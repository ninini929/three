# 文件名: tools/ni-create-demo-users.ps1
# 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-07
# 说明: 通过 Supabase Admin API 重建演示账号（自动生成 auth.identities，规避 SQL 直插
#       导致的 GoTrue 500），并用 REST 补种资料/收藏/播放日志。幂等可重复执行。
#       运行: powershell -File tools\ni-create-demo-users.ps1 （需先执行 ni-fix-auth-users.sql）
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

$EnvFile = Join-Path (Split-Path -Parent $PSScriptRoot) '.env'
$Map = @{}
Get-Content $EnvFile -Encoding UTF8 | ForEach-Object {
    $Line = $_.Trim()
    if ($Line -and -not $Line.StartsWith('#') -and $Line.Contains('=')) {
        $Idx = $Line.IndexOf('=')
        $Map[$Line.Substring(0, $Idx)] = $Line.Substring($Idx + 1)
    }
}
$Url = $Map['NI_SUPABASE_URL']
$Srv = $Map['NI_SUPABASE_SERVICE_ROLE_KEY']
$UA = 'niminghao-cli/1.0'
$SrvHeaders = @{ apikey = $Srv; Authorization = "Bearer $Srv" }

function NiInvoke {
    param($Method, $Uri, $Body, $ExtraHeaders = @{})
    $H = $SrvHeaders + $ExtraHeaders
    if ($Body) {
        return Invoke-WebRequest -UseBasicParsing -Uri $Uri -Method $Method -Headers $H -UserAgent $UA `
            -ContentType 'application/json' -Body $Body
    }
    return Invoke-WebRequest -UseBasicParsing -Uri $Uri -Method $Method -Headers $H -UserAgent $UA
}

function NiFindUserId {
    param($Email)
    try {
        $R = NiInvoke 'Get' "$Url/auth/v1/admin/users?per_page=200"
        $J = $R.Content | ConvertFrom-Json
        $U = $J.users | Where-Object { $_.email -eq $Email } | Select-Object -First 1
        if ($U) { return $U.id }
    } catch {
        Write-Host "  列出用户失败: $($_.Exception.Message)"
    }
    return $null
}

function NiCreateUser {
    param($Email, $Password, $Nickname)
    $Exists = NiFindUserId $Email
    if ($Exists) {
        Write-Host "  $Email 已存在 id=$Exists"
        return $Exists
    }
    $Body = '{"email":"' + $Email + '","password":"' + $Password + '","email_confirm":true}'
    try {
        $R = NiInvoke 'Post' "$Url/auth/v1/admin/users" $Body
        $Id = ($R.Content | ConvertFrom-Json).id
        Write-Host "  $Email 创建成功 id=$Id"
        return $Id
    } catch {
        $Code = if ($_.Exception.Response) { [int]$_.Exception.Response.StatusCode } else { -1 }
        Write-Host "  $Email 创建失败($Code)：$($_.ErrorDetails.Message)"
        return $null
    }
}

Write-Host '== 1. Admin API 创建演示账号 ==' -ForegroundColor Cyan
$DemoId = NiCreateUser 'ni-demo@example.com' 'ni_demo123' '演示用户'
$AdminId = NiCreateUser 'ni-admin@example.com' 'ni_admin123' '管理员'
if (-not $DemoId -or -not $AdminId) { Write-Host '账号创建失败，终止' -ForegroundColor Red; exit 1 }

Write-Host '== 2. REST 补种 ni_profiles ==' -ForegroundColor Cyan
$Profiles = @(
    @{ ni_id = $DemoId; ni_nickname = '演示用户'; ni_role = 'user'; ni_avatar = 'assets/images/ni-avatar-demo.svg' },
    @{ ni_id = $AdminId; ni_nickname = '管理员'; ni_role = 'admin'; ni_avatar = 'assets/images/ni-avatar-demo.svg' }
) | ConvertTo-Json
$R = NiInvoke 'Post' "$Url/rest/v1/ni_profiles?on_conflict=ni_id" $Profiles `
     @{ Prefer = 'resolution=merge-duplicates,return=minimal' }
Write-Host "  profiles -> $($R.StatusCode)"

Write-Host '== 3. REST 补种 ni_favorites（5 条） ==' -ForegroundColor Cyan
$Favs = @(1, 5, 12, 25, 35) | ForEach-Object {
    @{ ni_user_id = $DemoId; ni_song_id = $_ }
} | ConvertTo-Json
$R = NiInvoke 'Post' "$Url/rest/v1/ni_favorites?on_conflict=ni_user_id,ni_song_id" $Favs `
     @{ Prefer = 'resolution=ignore-duplicates,return=minimal' }
Write-Host "  favorites -> $($R.StatusCode)"

Write-Host '== 4. REST 补种 ni_play_logs（210 条，近7天） ==' -ForegroundColor Cyan
$Logs = 1..210 | ForEach-Object {
    $Uid = if ((Get-Random -Maximum 100) -lt 85) { $DemoId } else { $null }
    $SecondsAgo = [int](Get-Random -Maximum (7 * 24 * 3600))
    @{ ni_user_id = $Uid; ni_song_id = (Get-Random -Minimum 1 -Maximum 41);
       ni_played_at = (Get-Date).AddSeconds(-$SecondsAgo).ToUniversalTime().ToString('yyyy-MM-ddTHH:mm:ssZ') }
} | ConvertTo-Json -Depth 3
$R = NiInvoke 'Post' "$Url/rest/v1/ni_play_logs" $Logs @{ Prefer = 'return=minimal' }
Write-Host "  play_logs -> $($R.StatusCode)"

Write-Host '== 5. 登录验证 ==' -ForegroundColor Cyan
foreach ($U in @(@('ni-demo@example.com', 'ni_demo123'), @('ni-admin@example.com', 'ni_admin123'))) {
    try {
        $Body = '{"email":"' + $U[0] + '","password":"' + $U[1] + '"}'
        $R = Invoke-WebRequest -UseBasicParsing -Uri "$Url/auth/v1/token?grant_type=password" -Method Post `
             -Headers @{ apikey = $Map['NI_SUPABASE_ANON_KEY']; 'Content-Type' = 'application/json' } `
             -UserAgent $UA -Body $Body
        Write-Host "  $($U[0]) 登录 -> $($R.StatusCode) ✔"
    } catch {
        Write-Host "  $($U[0]) 登录失败：$($_.Exception.Message)" -ForegroundColor Red
    }
}
