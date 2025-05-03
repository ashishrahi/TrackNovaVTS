// toast.error(error.response.data.ErrorMessage || error.response.data.message, 
//     {
//       position: "top-center",
//       autoClose: 4000,
//       hideProgressBar: false,
//       closeOnClick: true,
//       pauseOnHover: false,
//       draggable: true,
//       // progress: undefined,
//       theme: "colored",
//       transition: Flip,
//   });

let role = "Admin"; 

console.log(role.includes(["Admin", "User" ]))



function parseCoordinateFromBytes(bytes) {
  const buffer = Buffer.from(bytes);
  const raw = buffer.readUInt32BE(); // Read 4 bytes as a 32-bit big-endian unsigned integer

  const degrees = Math.floor(raw / 1000000);
  const minutes = (raw % 1000000) / 10000;

  const decimalDegrees = degrees + (minutes / 60);
  return decimalDegrees;
}

// Example: Convert 02 d7 19 b0
const latitudeBytes = [0x02, 0xD7, 0x19, 0xB0];
const latitude = parseCoordinateFromBytes(latitudeBytes);

console.log("Latitude in decimal degrees:", latitude);



const lat =  26.473686;
const lon =  80.322518;
const mapLink = `https://www.google.com/maps?q=${lat},${lon}`;
console.log(mapLink);





"Live Home Pickup"