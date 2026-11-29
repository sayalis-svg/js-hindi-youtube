//Dates

// let mydate = new Date()
// console.log(mydate);
// console.log(mydate.toString());
// console.log(mydate.toDateString());
// console.log(mydate.toLocaleString());
// console.log(typeof mydate) //object
// let mycreatedate = new Date(2023,0,26)
// console.log(mycreatedate.toDateString())
// let mycreatedate = new Date("2023-01-26")
// let mycreatedate = new Date("03-26-2027")
// console.log(mycreatedate.toDateString())//

// let myTimeStamp =Date.now()
// console.log(myTimeStamp.getTime());
// console.log(Date.now()); // covert into sec min
// console.log(Math.floor (Date.now()/1000))

// let newDate=new Date();
// console.log(newDate.getMonth()+1);
// console.log(newDate .getDay())

// `${newDate.getDay()} and the time

// newDate.toLocaleString('default',{
//     weekday:"long",
// })

// let myCreatedDate = new Date(2027,02,26);//JavaScript months start from zero.
// console.log(myCreatedDate.toDateString())//Fri Mar 26 2027

// let myCreatedDate = new Date("2026-03-26");
// console.log(myCreatedDate.toDateString());

// let mydate = new Date();
// console.log(mydate.toString())//Sat Nov 28 2026 15:09:24 GMT+0530 (India Standard Time)
// console.log(mydate.toDateString())//Sat Nov 28 2026
// console.log(mydate.toLocaleString())//28/11/2026, 3:12:16 pm
// console.log(mydate.toLocaleTimeString())//3:13:41 pm
// console.log(mydate.toLocaleDateString())//28/11/2026,


// let myTimeStamp = Date.now();//1795859750677
// console.log(myTimeStamp);

//Convert milliseconds into seconds
// let myTimeStamp = (Math.floor(Date.now()/1000));
// console.log(myTimeStamp);
//1 second = 1,000 milliseconds.Date.now() returns milliseconds.
//Dividing by 1000 converts to seconds.

//**Alternative option */
// let mydate = new Date();
// console.log(mydate.getTime());


// let newdate = new Date();
// console.log(newdate.getFullYear());//2026
// console.log(newdate.getMonth()+1)//10 for NOV we add 1 ==11
// console.log(newdate.getDate())//28
// console.log(newdate.getDay())//	6 for Saturday

//****Getting the weekday name using toLocaleString()****/
// let newdate = new Date();
// console.log(
// newdate.toLocaleString("default",{
//     weekday:"long"
// })
// )
// let mydate = new Date()
// console.log(mydate.toLocaleString("en-IN",{
//     weekday:"long"
// }) )
//  console.log(mydate.toLocaleString("en-IN",{
//     day:"2-digit",
//     month:"long",
//     year:"numeric"
//  }));
// console.log(mydate.toLocaleDateString("en-IN",{
//     hour:"2-digit",
//     minute:"long",
//     hour12:true
// }))

//Example A – Display today's date in an attendance application

// let today = new Date();

// let attendanceDate = today.toDateString("en-IN",{
//     day:"2-digit",
//     month:"short",
//     year:"numeric"
// });
// console.log("Attendance Date:",attendanceDate);//Attendance Date: Sat Nov 28 2026

//Example B – Calculate time difference

// let startDate = new Date("2026-11-01");
// let endDate = new Date("2026-11-26");

// let difference = endDate.getTime()-startDate.getTime();
// let days = difference/(1000 * 60 * 60 * 24);
// console.log(days);//25

//Example C – Check whether a product offer has expired

// let offerEndDate = new Date("2027-11-02");
// let currentDate = new Date();
// console.log(currentDate);

//  if(currentDate > offerEndDate)
//  {
//     console.log("Offer Is Expired");
//  }else
//  {
//     console.log("offer Active")
//  }
// 2026-11-28T13:06:53.274Z
// offer Active


//****A. Local time vs UTC *****/
// let date = new Date();
//  console.log(date.toString());//local timezone
//  console.log(date.toISOString());//UTC

//B. Date object is mutable
// let date = new Date();
// date.setFullYear(2025);
// console.log(date);

//C. Invalid dates
// let date = new Date("invalid-date");
// console.log(date); //Invalid-date
// console.log(date.getTime());//NaN

//D. Date comparison
// let date1 = new Date("2026-11-28")
// let date2 = new Date("2026-12-01")
// console.log(date1 < date2 );//true
//Date objects can be compared by their timestamps.

// let date =new Date(2023,0,26);
// console.log(date.getMonth());
// console.log(date.getDay());


// let date = new Date(2023, 0, 26);

// console.log(
//     date.toLocaleString("en-IN", {
//         weekday: "long"
//     })
// );

// let date1 = new Date("2023-0-26");
// let date2 = new Date("2023-0-26");
// console.log(date1 == date2);//two different Date objects in memory.Different object references → false

// let date1 = new Date(2023, 0, 26);
// let date2 = new Date(2023, 0, 26);

// console.log(date1.getTime() === date2.getTime());// true

// let date = new Date("2023-01-26")
// // console.log(date.getUTCDate())
// console.log(date.getMonth());

// let date = new Date("invalide-date")
// console.log(Number.isNaN(date.getTime()))//true

//***calculate the difference between two dates in days.**
// let startdate = new Date("2023-01-01");
// let enddate = new Date("2023-01-05")
// console.log((enddate - startdate)/1000*60*60*24);

// let mydate = new Date()
// console.log(mydate.toLocaleDateString()); or //console.log(mydate.toTimeString())//12:24:18 GMT+0530 (India Standard Time)
// console.log(mydate.toDateString())
// console.log(mydate.getMonth())//10
// console.log(mydate.getDay())//0
// console.log(mydate.toTimeString())//12:24:18 GMT+0530 (India Standard Time)
// console.log(mydate.toDateString())//Sun Nov 29 2026

//***Developer-level approach */
// let mydate = new Date()
// let FormattedDate = mydate.toLocaleDateString("en-GB",{
//     day:"2-digit",
//     month:"long",
//     year:"numeric"
// });
// console.log(FormattedDate);

//***Exercise 2 – Display weekday and month name */
//Today is Sunday
//Current month is November

// let mydate = new Date();
// let weekday = mydate.toLocaleString("en-Gb",{
//      weekday:"long"
// })
// let month = mydate.toLocaleString("en-GB",{
//     moth:"long"
// })
// console.log("Today is"+weekday);
// console.log("Current month is"+month);


//Exercise 3 – Calculate age from date of birth

// let dob =new Date("2002-03-25")
// let today = new Date();

// let age = today.getFullYear()-dob.getFullYear()

// console.log("Date of Birth:",dob.toLocaleDateString("en-GB"));
// console.log("Age:", age )


