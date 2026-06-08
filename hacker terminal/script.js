console.log("working...")

const additem = async (item) => {
    await randomDelay();
    let div = document.createElement("div");
    div.innerHTML = item;
    document.body.append(div);

}

const randomDelay = () => {
   return new Promise((resolve, reject) => {
    ran = Math.floor(Math.random() * (2500 - 800 + 1)) + 800; 
    setTimeout(() => {
        resolve();
    }, ran);
   })
}

const main = async () => {

    
    let t = setInterval(() => {
    let last = document.body.lastElementChild;
    if (last.innerHTML.endsWith("...")){
    last.innerHTML = last.innerHTML.slice(0, last.innerHTML.length-3)
        
    } else {
    last.innerHTML = last.innerHTML + ".";
    }
    
}, 500);

let text = [
  "Initializing Hacking Protocol v4.8.2",
  "Establishing secure handshake with target mainframe",
  "Bypassing firewall defense layers [1/3]",
  "Injecting payload into memory address 0x7FFF5DEC",
  "Breaching root directory access granted",
  "Scanning system architecture",
  "Reading your local user files",
  "Password database file detected (SAM/Shadow)",
  "Decrypting SHA-256 password hashes",
  "Accessing secure personal documents directory",
  "Establishing encrypted upstream proxy tunnel",
  "Sending all passwords and personal files to remote server",
  "Data exfiltration complete (42.8 GB transferred)",
  "Deploying rootkit to maintain persistent backend access",
  "Clearing system event logs to mask intrusion",
  "Cleaning up temporary deployment files",
  "Connection closed. Terminal state: Secure"
];


for (const item of text) {
    await additem(item)
}

   await randomDelay();
   clearInterval(t);

}

main();