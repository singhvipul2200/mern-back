exports.welcomeUserEmail = (name, targetUrl) => {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Welcome to HireEdge!</title>
</head>

<body style="
  margin:0;
  padding:0;
  background:#F3F6FB;
  font-family:Arial, Helvetica, sans-serif;
">

<table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F3F6FB;padding:40px 20px;">
<tr>
<td align="center">

<table width="600" cellpadding="0" cellspacing="0" border="0" style="
  background:#ffffff;
  border-radius:20px;
  overflow:hidden;
  box-shadow:0 4px 20px rgba(0,0,0,0.08);
">

<!-- Header -->
<tr>
<td align="center" style="padding:40px 30px 20px;">
<h1 style="margin:0; color:#1846B9; font-size:42px; font-weight:700;">HireEdge</h1>
<p style="margin:8px 0 0; letter-spacing:4px; color:#6B7280; font-size:14px;">CONSULTING</p>
</td>
</tr>

<!-- Icon -->
<tr>
<td align="center">
<div style="
  width:70px;
  height:70px;
  background:#FEF3C7;
  border-radius:16px;
  line-height:70px;
  font-size:32px;
">
🎉
</div>
</td>
</tr>

<!-- Title -->
<tr>
<td align="center" style="padding:25px 40px 0;">
<h2 style="
  margin:0;
  color:#1846B9;
  font-size:38px;
  font-weight:700;
">
Welcome to the Team!
</h2>
</td>
</tr>

<!-- Description -->
<tr>
<td align="center" style="padding:20px 40px;">
<p style="margin:0; color:#6B7280; font-size:18px; line-height:1.7;">
Hello ${name},
</p>
<p style="margin:15px 0 0; color:#6B7280; font-size:16px; line-height:1.7;">
We're absolutely thrilled to have you here! Your registration was successful, and your account profile is fully activated. You are now ready to explore everything our platform offers.
</p>
<p style="margin:15px 0 0; color:#6B7280; font-size:16px; line-height:1.7;">
To get started right away and configure your profile dashboard, simply tap the button below.
</p>
</td>
</tr>

<!-- Button -->
<tr>
<td align="center" style="padding:15px 40px 25px;">
<a href="${targetUrl}" style="
  display:inline-block;
  background:#1846B9;
  color:#ffffff;
  text-decoration:none;
  padding:16px 40px;
  border-radius:10px;
  font-size:18px;
  font-weight:600;
">
Get Started Now
</a>
</td>
</tr>

<!-- Helpful Info Block (Matching Security Block Structure) -->
<tr>
<td style="padding:10px 40px 30px;">
<table width="100%" cellpadding="0" cellspacing="0" style="
  background:#F8FAFC;
  border-left:4px solid #1846B9;
  border-radius:10px;
">
<tr>
<td style="padding:20px;">
<h3 style="margin:0 0 12px; color:#1846B9; font-size:18px;">Quick Onboarding Tips</h3>
<ul style="margin:0; padding-left:20px; color:#6B7280; line-height:1.8; font-size:15px;">
<li>Complete your professional setup on your dashboard settings page.</li>
<li>Check out our documentation if you need any initial guidance.</li>
<li>If you ever run into roadblocks, our Support Team is standing by.</li>
</ul>
</td>
</tr>
</table>
</td>
</tr>

<!-- Footer -->
<tr>
<td align="center" style="padding:30px; border-top:1px solid #E5E7EB;">
<p style="margin:0; color:#9CA3AF; font-size:14px;">
© ${new Date().getFullYear()} HireEdge Consulting. All rights reserved.
</p>
</td>
</tr>

</table>

</td>
</tr>
</table>

</body>
</html>
`;
};