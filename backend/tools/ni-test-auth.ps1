# 文件名: tools/ni-test-auth.ps1
# 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-07
# 说明: T3 认证接口人工验收测试脚本。运行: powershell -File tools\ni-test-auth.ps1
#       （服务需已启动: npm start）

$Base = 'http://localhost:3000'

function Test-Api {
    param($Method, $Path, $BodyObj, $Token)
    $Headers = @{}
    if ($Token) { $Headers.Authorization = "Bearer $Token" }
    try {
        if ($BodyObj) {
            $R = Invoke-WebRequest -Uri "$Base$Path" -Method $Method -Headers $Headers `
                 -ContentType 'application/json; charset=utf-8' -Body ($BodyObj | ConvertTo-Json)
        } else {
            $R = Invoke-WebRequest -Uri "$Base$Path" -Method $Method -Headers $Headers
        }
        return [pscustomobject]@{ Status = [int]$R.StatusCode; Body = $R.Content }
    } catch {
        $Status = if ($_.Exception.Response) { [int]$_.Exception.Response.StatusCode } else { -1 }
        return [pscustomobject]@{ Status = $Status; Body = $_.ErrorDetails.Message }
    }
}

Write-Host '== T3 认证接口验收 ==' -ForegroundColor Cyan

# 1 注册成功（每次先删除历史测试账号，保证可重复执行）
ni_setup: {
    # 占位标签，实际清理走 API 无法实现，改为换随机用户名
}
$RunId = Get-Date -Format 'HHmmss'
$User1 = "ni_t$RunId"

$R1 = Test-Api 'Post' '/api/auth/register' @{ username = $User1; password = '123456'; nickname = '测试用户' }
Write-Host "1 注册成功           -> $($R1.Status) $($R1.Body)"

$R2 = Test-Api 'Post' '/api/auth/register' @{ username = $User1; password = '123456'; nickname = '重复注册' }
Write-Host "2 重复用户名         -> $($R2.Status) $($R2.Body)  (期望400)"

$R3 = Test-Api 'Post' '/api/auth/register' @{ username = 'ab'; password = '123' }
Write-Host "3 非法参数           -> $($R3.Status) $($R3.Body)  (期望400)"

# 4 登录演示账号成功
$R4 = Test-Api 'Post' '/api/auth/login' @{ username = 'ni_demo'; password = 'ni_demo123' }
Write-Host "4 登录成功           -> $($R4.Status)"
$Token = ''
try { $Token = ($R4.Body | ConvertFrom-Json).data.token } catch {}
Write-Host "  token 前20位: $($Token.Substring(0,[Math]::Min(20,$Token.Length)))..."

$R5 = Test-Api 'Post' '/api/auth/login' @{ username = 'ni_demo'; password = 'wrongpass' }
Write-Host "5 错误密码           -> $($R5.Status) $($R5.Body)  (期望400)"

# 6 带 token 访问 profile
$R6 = Test-Api 'Get' '/api/user/profile' $null $Token
Write-Host "6 带token profile    -> $($R6.Status) $($R6.Body.Substring(0,[Math]::Min(160,$R6.Body.Length)))"

# 7 无 token
$R7 = Test-Api 'Get' '/api/user/profile'
Write-Host "7 无token profile    -> $($R7.Status) $($R7.Body)  (期望401)"

# 8 伪造 token
$R8 = Test-Api 'Get' '/api/user/profile' $null 'fake.token.xxx'
Write-Host "8 伪造token profile  -> $($R8.Status) $($R8.Body)  (期望401)"

# 9 接口 404 兜底
$R9 = Test-Api 'Get' '/api/not-exist'
Write-Host "9 不存在接口         -> $($R9.Status) $($R9.Body)  (期望404)"

# 10 敏感路径拦截
$R10 = Test-Api 'Get' '/server/.env'
Write-Host "10 /server/.env 拦截 -> $($R10.Status)  (期望404)"
