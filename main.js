console.log("\n");
console.log("////////////// R-ALAB 308.4.1: Working with Data Collections ////////////// ")
console.log("\n");
//////////////////////////// Part 1 //////////////////////////////

// Refactor: I made the code more efficient. Just used just one variable for cell (singleCell) and one variable for line, instead of 4 (cell1,cell2,cell3,cell4)

console.log('//////////// Part 1: /////////////');
console.log("Refactor: I made the code more efficient. Just used one variable for cell (singleCell) and one variable for line, instead of 4 (cell1,cell2,cell3,cell4)");
console.log("\n");

let csvdata = "ID,Name,Occupation,Age\n42,Bruce,Knight,41\n57,Bob,Fry Cook,19\n63,Blaine,Quiz Master,58\n98,Bill,Doctor’s Assistant,26";
//let csvdata = "Index,Mass (kg),Spring 1 (m),Spring 2 (m)\n1,0.00,0.050,0.050\n2,0.49,0.066,0.066\n3,0.98,0.087,0.080\n4,1.47,0.116,0.108\n5,1.96,0.142,0.138\n6,2.45,0.166,0.158\n7,2.94,0.193,0.174\n8,3.43,0.204,0.192\n9,3.92,0.226,0.205\n10,4.41,0.238,0.232";
//let csvdata = "Id,Name,Occupation,Age\n42,Bruce,Knight,41\n48,Barry,Runner,25\n57,Bob,Fry Cook,19\n63,Blaine,Quiz Master,58\n7,Bilbo,None,111";


let singleCell = "";
let line = "";

for (let i = 0; i < csvdata.length; i++) {

    if (i < (csvdata.length - 1)) { // iterate and save data in variables till 2nd last character
        if (csvdata[i] == ',') { // when we hit the , delimeter 

            line += singleCell;
            line += ',';
            singleCell = "";

        } else if (csvdata[i] == '\n') { // when we hit the \n delimeter

            line += singleCell;
            console.log(line);
            line = "";
            singleCell = "";

        } else {

            singleCell += csvdata[i];

        }
    } else { // when we reach the last character

        singleCell += csvdata[i];
        line += singleCell;
        console.log(line);

    }

}


console.log('\n');


//////////////////////////// Part 2 //////////////////////////////

console.log('//////////// Part 2: /////////////');
console.log('\n');

let dataPart2 = "ID,Name,Occupation,Age\n42,Bruce,Knight,41\n57,Bob,Fry Cook,19\n63,Blaine,Quiz Master,58\n98,Bill,Doctor’s Assistant,26";
//let dataPart2 = "Index,Mass (kg),Spring 1 (m),Spring 2 (m)\n1,0.00,0.050,0.050\n2,0.49,0.066,0.066\n3,0.98,0.087,0.080\n4,1.47,0.116,0.108\n5,1.96,0.142,0.138\n6,2.45,0.166,0.158\n7,2.94,0.193,0.174\n8,3.43,0.204,0.192\n9,3.92,0.226,0.205\n10,4.41,0.238,0.232";

// step1: split the csv data into an array with delimiter '\n'
console.log("step1: split the csv data into an array with delimiter '\\n' - the next line delimiter ");
let splitMainArray = dataPart2.split('\n');
console.log(splitMainArray);
console.log('\n');

// step 2: split the individual index elements of this array (string), into individual arrays with delimiter ','
console.log("step 2: split the individual index elements of this array (string elements), into individual arrays with delimiter ',' ");
for (let i = 0; i < splitMainArray.length; i++) {
    let splitSubArray = splitMainArray[i].split(',');
    splitMainArray[i] = splitSubArray;
}
console.log(splitMainArray);


console.log('\n');

//////////////////////////// Part 3 //////////////////////////////

console.log('//////////// Part 3: /////////////');
console.log('\n');

// Step1: get all the keys in an array
console.log("Step1: get all the keys in an array");
//// our split main array (from part 2) is - splitMainArray
let keyArray = splitMainArray[0];
console.log("the key array: ", keyArray);
console.log('\n');

// convert the keys in the array into lower case
let len = keyArray.length; // length of each row, or number of keys
console.log("Step2: convert the keys in the array into lower case");
for (let i = 0; i < len; i++) {
    keyArray[i] = keyArray[i].toLowerCase();
}
console.log(keyArray);
console.log('\n');

// step3: looping through our main array, creating objects ( and adding the properties) and finally adding it in our final array
console.log("step3: looping through our main array, creating objects (and addind the properties) and finally adding it in our final array, objectArray");

let objectArray = [];

for (let i = 1; i < splitMainArray.length; i++) { // skipping the header (key) part of the array, iterating from 1st row till last
    let obj = {}; // initialising a new object at the start of a row
    for (let j = 0; j < splitMainArray[i].length; j++) { // looping through individual column data (values)
        let key = keyArray[j]; // key
        let val = splitMainArray[i][j]; // value
        // obj.keyArray[j] = splitMainArray[i][j];
        obj[key] = val; // adding the properties in the object
    }
    objectArray.push(obj); // adding the object into the object array
}

console.log('\n');
console.log('Our Object Array: ');
console.log(objectArray);
console.log('\n');



//////////////////////////// Part 4 //////////////////////////////

console.log('//////////// Part 4: /////////////');
console.log('\n');

// Part4, #1: Remove the last element from the sorted array.
console.log("Part4, #1: Remove the last element from the sorted array.");
console.log('\n');
objectArray.pop();
console.log('Our modified Object Array: ');
console.log(objectArray);
console.log('\n');

// Part4, #2: Insert the following object at index 1:
console.log("Part4, #2: Insert the following object at index 1:");
console.log('\n');
let newObj1 = { id: "48", name: "Barry", occupation: "Runner", age: "25" };
objectArray.splice(1, 0, newObj1);
console.log('Our modified Object Array: ');
console.log(objectArray);
console.log('\n');

// Part4, #3: Add the following object to the end of the array:
console.log("Part4, #3: Add the following object to the end of the array:");
console.log('\n');
let newObj2 = { id: "7", name: "Bilbo", occupation: "None", age: "111" };
objectArray.push(newObj2);
console.log('Our modified Object Array: ');
console.log(objectArray);
console.log('\n');

// Part4, #4: Finally, use the values of each object within the array and the array’s length property to calculate the average age of the group
console.log("Part4, #4: Finally, use the values of each object within the array and the array’s length property to calculate the average age of the group");
console.log('\n');
let ageSum = 0;
let numOfPeople = 0;
for (let i = 0; i < objectArray.length; i++) {
    let ageInString = objectArray[i].age;
    ageSum += parseInt(ageInString);
    console.log(`Age of ${objectArray[i].name} is : ${objectArray[i].age}`)
    numOfPeople++;
}
let avgAge = ageSum / numOfPeople;
console.log('The average age of the group is: ', avgAge);
console.log('\n');



//////////////////////////// Part 5 //////////////////////////////

console.log('//////////// Part 5: /////////////');
console.log('\n');


// our object array is objectArray
let recoveredCsvData = ""; // our final recovered csv data
let recoveredCsvDataWithBreakPoint = ""; // our final recovered csv data, with break point as shown in the assignment doc

// one method I saw on google, is to use Object.keys(obj) to get the keys in an array and so on.
// Part5, Step 1: use Object.keys(obj) to get the keys in an array first
console.log("Part5, Step 1: use Object.keys(obj) to get the keys in an array first");
console.log('\n');

/////////////
///// dylan's method to get individual key and value

// for(let key in objectArray[0]){
//     console.log(key);
//     objectArray[0][key];
// }

/////////////

let key = Object.keys(objectArray[0]); // creates a string arrray with the keys of object objectArray
console.log('Recovered Key Array: ', key);
console.log('\n');

// Part5, Step 2: make the keys first letter upper case
console.log("Part5, Step 2: make the keys first letter upper case");
console.log('\n');
for (let i = 0; i < key.length; i++) {
    let firstLetterOfKey = key[i][0];
    let firstLetterCap = firstLetterOfKey.toUpperCase();
    let restOfTheKey = key[i].slice(1);
    key[i] = firstLetterCap + restOfTheKey;
}
console.log('Recovered Key Array with keys first letter in upper case: ', key);
console.log('\n');

// Part5, Step 3: loop through whole objectArray, get individual object key's value, convert them to string and add them in your final string to get the final csv data
// convert the key array into a string with delimter ',' and add it in the final csv string
recoveredCsvData += key.join(',');
recoveredCsvDataWithBreakPoint += key.join(',');


console.log('Part5, Step 3: loop through whole objectArray, get individual object value, convert them to string and add them in your final string to get the final csv data');
console.log('\n');

for (let i = 0; i<objectArray.length; i++) { // looping through individual row (objects)
    let valueArrayString = [];
    let j = 0;
    for (let key in objectArray[i]) { // looping through individual column data (values)
        let value = objectArray[i][key];
        valueArrayString[j] = value;
        j++;
    }
    let valueString = valueArrayString.join(',');
    recoveredCsvData += "\n";
    recoveredCsvData += valueString;

    ////// extra work, to get csv data way its shown in the assignment document
    recoveredCsvDataWithBreakPoint += "\\n";
    recoveredCsvDataWithBreakPoint += valueString;
}

console.log('Recovered CSV Final Data the way its shown in the assignment document: ');
console.log(recoveredCsvDataWithBreakPoint);
console.log('\n');

console.log('Actual Recovered CSV Final Data: ');
console.log('\n');
console.log(recoveredCsvData);
console.log('\n');



//////////////////////////////