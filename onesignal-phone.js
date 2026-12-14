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
