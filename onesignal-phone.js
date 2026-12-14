if (/iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)) {
 document.getElementById("phonePush").hidden=false;
 window.OneSignalDeferred=window.OneSignalDeferred||[];
 window.OneSignalDeferred.push(async function(os){
 const status=document.getElementById("phoneStatus"), button=document.getElementById("phoneEnable");
 try { await os.init({appId:"767b265a-6cc1-4232-a049-375a049ca74f",serviceWorkerPath:"/reservepoint/push/OneSignalSDKWorker.js",serviceWorkerParam:{scope:"/reservepoint/push/"},autoResubscribe:false,notifyButton:{enable:false}});
 const show=()=>{status.textContent=os.User.PushSubscription.optedIn ? "Subscribed. Subscription ID: "+os.User.PushSubscription.id : "Not subscribed. Open from your iPhone Home Screen.";};
 os.User.PushSubscription.addEventListener("change",show);show();
 button.onclick=async()=>{try{const {data,error}=await db.rpc("is_admin");if(error||!data)throw Error("Administrator login required");await os.User.PushSubscription.optIn();show();}catch(e){status.textContent=e.message;}};
 }catch(e){status.textContent=e.message;}
 });
}

// Sending a test does not subscribe the current device.
const testButton = document.getElementById("phoneTest");
if (testButton) testButton.onclick = async () => {
 const status = document.getElementById("phoneTestStatus");
 testButton.disabled = true; status.textContent = "Sending…";
 try {
  const {data: {session}, error: authError} = await db.auth.getSession();
  if (authError || !session) throw Error("Please sign in again.");
  const response = await fetch(CONFIG.url + "/functions/v1/onesignal-notify", {method:"POST", headers:{Authorization:"Bearer " + session.access_token, apikey:CONFIG.key, "Content-Type":"application/json"}, body:"{}"});
  const result = await response.json();
  if (!response.ok || !result.id) throw Error(result.error || "Notification was not accepted. Check Edge Function logs.");
  status.textContent = "OneSignal accepted the test. Check your iPhone.";
 } catch(e) { status.textContent = e.message; } finally { testButton.disabled = false; }
};
