import CryptoJS from 'crypto-js';
// import crypto from "crypto-browserify"

const key_ = "z3/9Y2V1zCWO3Us9fL9h5AQvcUDd+g5JCL5/vMDLYw8="

console.log("key_ is", key_)
// Function to decrypt data
const decryptData = (encryptedData, iv) => {
  // console.log('Decrypt Data Function Called');
  // console.log('Encrypted Data:', encryptedData);
  // console.log('IV:', iv);

  // Convert key and IV from hex to WordArray format
  const keys = CryptoJS.enc.Base64.parse(key_);
  const ivs = CryptoJS.enc.Base64.parse(iv);

  // console.log("keyWordArray", keys)
  // console.log("ivWordArray", ivs)

  // Decrypt the data
  const bytes = CryptoJS.AES.decrypt(encryptedData,  keys, {
    iv: ivs
  });

  // console.log("bytes", bytes)

  // Convert the decrypted bytes back to UTF-8 string and parse JSON
  const decrypted = bytes.toString(CryptoJS.enc.Utf8);
 

  // Handle potential parsing error
  if (!decrypted) {
    return console.log("Failed to decrypt");
  }
  // console.log("decrypted: ", decrypted);
  return JSON.parse(decrypted);
};

export default decryptData;


// const decryptingData = (encryptedData, iv, key)=>{
//     const decipher = crypto.createDecipheriv(
//         algorithm,
//         Buffer.from(key, "hex"),
//         Buffer.from(iv, "hex")
//       );
//     let decrypted = decipher.update(encryptedData, "hex", "utf8");
//     decrypted += decipher.final("utf8");
//     return JSON.parse(decrypted);
     
// }




