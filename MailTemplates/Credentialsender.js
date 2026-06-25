exports.subAdminCredentialsEmail = (name, email, password, loginUrl) => {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Sub-Admin Credentials - HireEdge</title>
</head>
<body style="margin:0; padding:0; background:#F3F6FB; font-family:Arial, Helvetica, sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F3F6FB;padding:40px 20px;">
<tr>
<td align="center">
<table width="600" cellpadding="0" cellspacing="0" border="0" style="background:#ffffff; border-radius:20px; overflow:hidden; box-shadow:0 4px 20px rgba(0,0,0,0.08);">
<tr><td align="center" style="padding:40px 30px 20px;"><h1 style="margin:0; color:#1846B9; font-size:42px; font-weight:700;">HireEdge</h1><p style="margin:8px 0 0; letter-spacing:4px; color:#6B7280; font-size:14px;">CONSULTING</p></td></tr>
<tr><td align="center"><div style="width:70px; height:70px; background:#ECFDF5; border-radius:16px; line-height:70px; font-size:32px;">🛠️</div></td></tr>
<tr><td align="center" style="padding:25px 40px 0;"><h2 style="margin:0; color:#1846B9; font-size:34px; font-weight:700;">Sub-Admin Account Created</h2></td></tr>
<tr><td align="center" style="padding:20px 40px;"><p style="margin:0; color:#6B7280; font-size:18px; line-height:1.7;">Hello ${name},</p><p style="margin:10px 0 0; color:#6B7280; font-size:16px; line-height:1.7;">Your Sub-Admin profile has been successfully set up. Below are your official administrator access credentials:</p></td></tr>
<tr>
<td align="center" style="padding:10px 40px;">
<div style="text-align:left; max-width:400px; padding:20px 30px; border:2px solid #D1FAE5; border-radius:14px; background:#F0FDF4; font-size:16px; color:#374151; line-height:1.8;">
  <strong>Email:</strong> <span style="color:#059669; font-weight:600;">${email}</span><br/>
  <strong>Temporary Password:</strong> <span style="color:#059669; font-weight:600;">${password}</span>
</div>
</td>
</tr>
<tr><td align="center" style="padding:25px 40px;"><a href="${loginUrl}" style="display:inline-block; background:#1846B9; color:#ffffff; text-decoration:none; padding:16px 40px; border-radius:10px; font-size:18px; font-weight:600;">Login to Admin Portal</a></td></tr>
<tr><td style="padding:20px 40px;"><table width="100%" cellpadding="0" cellspacing="0" style="background:#F8FAFC; border-left:4px solid #059669; border-radius:10px;"><tr><td style="padding:20px;"><h3 style="margin:0 0 12px; color:#059669; font-size:18px;">Security Information</h3><ul style="margin:0; padding-left:20px; color:#6B7280; line-height:1.8; font-size:15px;"><li>You will be required to change your temporary password upon first login.</li><li>Keep these administrative credentials completely confidential.</li><li>Ensure you sign out of shared devices immediately after work sessions.</li></ul></td></tr></table></td></tr>
<tr><td align="center" style="padding:30px; border-top:1px solid #E5E7EB;"><p style="margin:0; color:#9CA3AF; font-size:14px;">© ${new Date().getFullYear()} HireEdge Consulting. All rights reserved.</p></td></tr>
</table>
</td>
</tr>
</table>
</body>
</html>
`;
};

exports.hrCredentialsEmail = (name, email, password, loginUrl) => {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>HR Recruiter Credentials - HireEdge</title>
</head>
<body style="margin:0; padding:0; background:#F3F6FB; font-family:Arial, Helvetica, sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F3F6FB;padding:40px 20px;">
<tr>
<td align="center">
<table width="600" cellpadding="0" cellspacing="0" border="0" style="background:#ffffff; border-radius:20px; overflow:hidden; box-shadow:0 4px 20px rgba(0,0,0,0.08);">
<tr><td align="center" style="padding:40px 30px 20px;"><h1 style="margin:0; color:#1846B9; font-size:42px; font-weight:700;">HireEdge</h1><p style="margin:8px 0 0; letter-spacing:4px; color:#6B7280; font-size:14px;">CONSULTING</p></td></tr>
<tr><td align="center"><div style="width:70px; height:70px; background:#F5F3FF; border-radius:16px; line-height:70px; font-size:32px;">💼</div></td></tr>
<tr><td align="center" style="padding:25px 40px 0;"><h2 style="margin:0; color:#1846B9; font-size:34px; font-weight:700;">Welcome to the HR Team</h2></td></tr>
<tr><td align="center" style="padding:20px 40px;"><p style="margin:0; color:#6B7280; font-size:18px; line-height:1.7;">Hello ${name},</p><p style="margin:10px 0 0; color:#6B7280; font-size:16px; line-height:1.7;">Your Recruiter account has been fully provisioned. Please use these credentials to access the HireEdge internal system:</p></td></tr>
<tr>
<td align="center" style="padding:10px 40px;">
<div style="text-align:left; max-width:400px; padding:20px 30px; border:2px solid #DDD6FE; border-radius:14px; background:#F5F3FF; font-size:16px; color:#374151; line-height:1.8;">
  <strong>Email:</strong> <span style="color:#7C3AED; font-weight:600;">${email}</span><br/>
  <strong>Temporary Password:</strong> <span style="color:#7C3AED; font-weight:600;">${password}</span>
</div>
</td>
</tr>
<tr><td align="center" style="padding:25px 40px;"><a href="${loginUrl}" style="display:inline-block; background:#1846B9; color:#ffffff; text-decoration:none; padding:16px 40px; border-radius:10px; font-size:18px; font-weight:600;">Login to HR Dashboard</a></td></tr>
<tr><td style="padding:20px 40px;"><table width="100%" cellpadding="0" cellspacing="0" style="background:#F8FAFC; border-left:4px solid #7C3AED; border-radius:10px;"><tr><td style="padding:20px;"><h3 style="margin:0 0 12px; color:#7C3AED; font-size:18px;">Security Information</h3><ul style="margin:0; padding-left:20px; color:#6B7280; line-height:1.8; font-size:15px;"><li>Please update your security password immediately upon your first onboarding session.</li><li>Do not share applicant data or access keys outside the official platform.</li><li>Report any suspicious access to system administrators immediately.</li></ul></td></tr></table></td></tr>
<tr><td align="center" style="padding:30px; border-top:1px solid #E5E7EB;"><p style="margin:0; color:#9CA3AF; font-size:14px;">© ${new Date().getFullYear()} HireEdge Consulting. All rights reserved.</p></td></tr>
</table>
</td>
</tr>
</table>
</body>
</html>
`;
};

exports.supportCredentialsEmail = (name, email, password, loginUrl) => {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Support Staff Credentials - HireEdge</title>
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
  background:#E0F2FE;
  border-radius:16px;
  line-height:70px;
  font-size:32px;
">
🎧
</div>
</td>
</tr>

<!-- Title -->
<tr>
<td align="center" style="padding:25px 40px 0;">
<h2 style="
  margin:0;
  color:#1846B9;
  font-size:34px;
  font-weight:700;
">
Support Account Created
</h2>
</td>
</tr>

<!-- Description -->
<tr>
<td align="center" style="padding:20px 40px;">
<p style="margin:0; color:#6B7280; font-size:18px; line-height:1.7;">
Hello ${name},
</p>
<p style="margin:10px 0 0; color:#6B7280; font-size:16px; line-height:1.7;">
Your agent account has been activated. Please utilize the official support console credentials listed below to sign into your desk:
</p>
</td>
</tr>

<!-- Credentials Box -->
<tr>
<td align="center" style="padding:10px 40px;">
<div style="
  text-align:left; 
  max-width:400px; 
  padding:20px 30px; 
  border:2px solid #BAE6FD; 
  border-radius:14px; 
  background:#F0F9FF; 
  font-size:16px; 
  color:#374151; 
  line-height:1.8;
">
  <strong>Email Address:</strong> <span style="color:#0369A1; font-weight:600;">${email}</span><br/>
  <strong>Temporary Password:</strong> <span style="color:#0369A1; font-weight:600;">${password}</span>
</div>
</td>
</tr>

<!-- Button -->
<tr>
<td align="center" style="padding:25px 40px;">
<a href="${loginUrl}" style="
  display:inline-block;
  background:#1846B9;
  color:#ffffff;
  text-decoration:none;
  padding:16px 40px;
  border-radius:10px;
  font-size:18px;
  font-weight:600;
">
Access Support Desk
</a>
</td>
</tr>

<!-- Security Info -->
<tr>
<td style="padding:20px 40px;">
<table width="100%" cellpadding="0" cellspacing="0" style="
  background:#F8FAFC;
  border-left:4px solid #0369A1;
  border-radius:10px;
">
<tr>
<td style="padding:20px;">
<h3 style="margin:0 0 12px; color:#0369A1; font-size:18px;">Security Information</h3>
<ul style="margin:0; padding-left:20px; color:#6B7280; line-height:1.8; font-size:15px;">
<li>You are required to change this password on your initial entry.</li>
<li>Never handle or store customer verification assets outside the main platform.</li>
<li>Do not distribute ticketing or platform console access credentials.</li>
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