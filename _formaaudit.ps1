$base = "http://localhost:3199"
$ErrorActionPreference = "Stop"

function Invoke-Surface($label, $path, $payloadObject, $mailFlag) {
  $json = $payloadObject | ConvertTo-Json -Compress
  try {
    $resp = Invoke-WebRequest -UseBasicParsing -Uri "$base$path" -Method Post -ContentType "application/json" -Body $json
    $raw = $resp.Content
    $obj = $raw | ConvertFrom-Json
    $flagValue = $obj.$mailFlag
    # Leak signature is the joined distribution list, which only appears if an
    # unredacted delivery.detail reached the browser. A visitor echoing their own
    # address back in autoReply.to is expected and must not trip this.
    $leak = if ($raw -match "Info@coreenact\.com,\s*shivam" -or $raw -match "NOTIFICATION_EMAIL") { "LEAK!" } else { "clean" }
    Write-Output ("{0,-34} {1,-26} {2,-9} {3}" -f $label, "HTTP $($resp.StatusCode)", ($flagValue | Out-String).Trim(), "recipient-leak=$leak")
    return $obj
  } catch {
    Write-Output ("{0,-34} FAILED: $($_.Exception.Message)" -f $label)
    return $null
  }
}

Write-Output "===== every surface that is supposed to reach the inbox ====="
Write-Output ""

# 1. Mail self-test
$t = Invoke-Surface "email-test (probe)" "/api/email-test" @{} "success"
Write-Output "    detail: $($t.detail)"

# 2. Contact page form  (/contact route)
$e1 = Invoke-Surface "ContactPage form" "/api/enquiry" @{
  source  = "contact_page"; name = "Anjali Verma"; email = "info@coreenact.com"
  company = "Saffron Textiles"; phone = "+91 90000 00001"; service = "D365 Business Central"
  office = "Faridabad HQ"; notes = "Form audit test from the contact page."
} "emailDispatched"
Write-Output "    transport=$($e1.transport) note=$($e1.smtpNote)"
Write-Output "    autoReply sent=$($e1.autoReply.sent) transport=$($e1.autoReply.transport) reason=$($e1.autoReply.reason)"

# 3. Consultation modal (opened by CTAs on every other page)
$e2 = Invoke-Surface "ContactModal (all page CTAs)" "/api/enquiry" @{
  source  = "consultation_modal"; name = "Rohit Menon"; email = "shivam.yadav@coreenact.com"
  company = "Coastal Foods"; phone = "+91 90000 00002"
  interest = "NAV to Business Central migration"; office = "Mississauga"
  message = "Modal opened from a solution detail page CTA."
} "emailDispatched"
Write-Output "    transport=$($e2.transport) autoReply sent=$($e2.autoReply.sent)"

# 4. Chat agent lead capture
$l = Invoke-Surface "Site agent -> /api/leads" "/api/leads" @{
  name = "Priya Sharma"; email = "priya@acme-mfg.example"
  company = "Acme Manufacturing"; interest = "GST e-invoicing + BC"
  notes = "Wants a discovery call."; chatSnippet = "Asked about migration timeline."
} "notification"
Write-Output "    delivered=$($l.notification.delivered) transport=$($l.notification.transport) score=$($l.lead.score)"

# 5. Live chat widget - first message of a session
$c1 = Invoke-Surface "Live chat (1st message)" "/api/live-chat/message" @{
  sessionId = "TEST-FORM-AUDIT-1"; visitorName = "Karishma Jain"; visitorPhone = "+91 98765 43210"
  content = "Do you support GST e-invoicing inside Business Central for India?"
} "notification"
Write-Output "    delivered=$($c1.notification.delivered) transport=$($c1.notification.transport)"

# 6. Same session, second message - must be throttled, not a second mail
$c2 = Invoke-Surface "Live chat (2nd, same session)" "/api/live-chat/message" @{
  sessionId = "TEST-FORM-AUDIT-1"; visitorName = "Karishma Jain"; visitorPhone = "+91 98765 43210"
  content = "Also, what is the implementation timeline?"
} "notification"
Write-Output "    delivered=$($c2.notification.delivered) reason=$($c2.notification.reason)"

Write-Output ""
Write-Output "===== transport state after all sends ====="
$st = Invoke-RestMethod -Uri "$base/api/email-status"
Write-Output "active=$($st.activeTransport) graph.configured=$($st.graph.configured) pendingRetries=$($st.pendingRetries.Count)"
