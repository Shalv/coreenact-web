$base = "http://localhost:3199"

function Post-Enquiry($email, $name) {
  $body = @{
    source  = "contact_page"
    name    = $name
    email   = $email
    company = "ACME Industrial"
    service = "Dynamics 365 Business Central"
    notes   = "confirmation throttle check"
  } | ConvertTo-Json
  try {
    $r = Invoke-RestMethod -Uri "$base/api/enquiry" -Method Post -ContentType "application/json" -Body $body
    return "success=$($r.success) autoReply=" + ($r.autoReply | ConvertTo-Json -Compress)
  } catch {
    return "HTTP ERROR: $($_.Exception.Message)"
  }
}

Write-Output "1 first submit : $(Post-Enquiry 'prospect@acme-industrial.com' 'First Last')"
Write-Output "2 same address : $(Post-Enquiry 'prospect@acme-industrial.com' 'First Last')"
Write-Output "3 other addr   : $(Post-Enquiry 'other@novafoods.in' 'Other Person')"
Write-Output "4 bad email    : $(Post-Enquiry 'not-an-email' 'Bad Address')"
Write-Output "5 xss-ish name : $(Post-Enquiry 'markup@novafoods.in' '<script>alert(1)</script>')"

Write-Output "`n--- hourly cap bookkeeping (status) ---"
$st = Invoke-RestMethod -Uri "$base/api/email-status"
Write-Output "activeTransport=$($st.activeTransport) pendingRetries=$($st.pendingRetries.Count) status=$($st.status)"
