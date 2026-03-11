// HOMEWORK — SIMPLE CONTACT CARD
// -----------------------------------------------

// STEP 1: Create an array called contacts.
//         It should contain at least 2 objects.

let contacts = [
    {name: "Soon",
    phone: "123-4567-8910",
    isFavorite: false,},
    {name: "Bob",
    phone: "234-5678-9101",
    isFavorite: true,},
    {name: "Manny",
    phone: "456-7891-0111",
    isFavorite: true,},
]

console.log(contacts.length);
console.log(contacts[0].name);
contacts[2].isFavorite = false;

contacts.push({name: "Paul",
phone: "456-7891-1123",
isFavorite: false,});

console.log(contacts);

// STEP 2: Each contact object needs:
//         name (string)
//         phone (string or number)
//         isFavorite (boolean)

// STEP 3: Log the total number of contacts.

// STEP 4: Log the name of the first contact.

// STEP 5: Update one contact’s isFavorite value.

// STEP 6: Add (push) a new contact object.

// STEP 7: Log the updated contacts array.
