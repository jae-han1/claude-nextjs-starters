param(
    [string]$EventType = "permission"
)

$OutputEncoding = [System.Text.Encoding]::UTF8
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

$time = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
$webhookUrl = $env:SLACK_WEBHOOK_URL

if (-not $webhookUrl) {
    Write-Error "SLACK_WEBHOOK_URL 환경변수가 설정되지 않았습니다"
    exit 1
}

try {
    $stdinRaw = [Console]::In.ReadToEnd()
    $json = $stdinRaw | ConvertFrom-Json -ErrorAction SilentlyContinue
} catch {
    $json = $null
}

if ($EventType -eq "permission") {
    $toolName = if ($json -and $json.tool_name) { $json.tool_name } else { "알 수 없음" }
    $filePath = if ($json -and $json.tool_input -and $json.tool_input.file_path) { $json.tool_input.file_path } else { "" }

    $text = "[$time] Claude Code 권한 요청`n도구: $toolName"
    if ($filePath) { $text += "`n파일: $filePath" }
    $text += "`n상태: 승인 대기 중..."
    $emoji = ":warning:"
    $username = "Claude Code - 권한 요청"
} else {
    $text = "[$time] Claude Code 업무 완료`n상태: 모든 작업이 완료되었습니다."
    $emoji = ":white_check_mark:"
    $username = "Claude Code - 업무 완료"
}

$payload = @{
    channel    = "#claude-code"
    username   = $username
    text       = $text
    icon_emoji = $emoji
} | ConvertTo-Json -Compress

# curl 대신 Invoke-RestMethod 사용 - UTF-8 바이트로 직접 전송하여 인코딩 문제 해결
$bodyBytes = [System.Text.Encoding]::UTF8.GetBytes($payload)
Invoke-RestMethod -Uri $webhookUrl -Method Post -ContentType "application/json; charset=utf-8" -Body $bodyBytes

