// MongoDB script to create collections and insert data for a flight booking system
//Create passenger collection
db.createCollection("passenger", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["pid", "pname", "pgender", "pemail", "phone"],
      properties: {
        pid: { bsonType: "int" },
        pname: { bsonType: "string" },
        pgender: { enum : ["Male", "Female"] },
        pemail: { bsonType: "string" },
        phone: { bsonType: "int" }
      }
    }
  }
});

//Insert data into passenger collection
db.passenger.insertMany([
  {
    pid: 1,
    pname: "Jane Doe",
    pgender: "Female",
    pemail: "jane12@gmail.com",
    phone: 2533353
  },
  {
    pid: 2,
    pname: "Hugo Smith",
    pgender: "Male",
    pemail: "hugo34@gmail.com",
    phone: 9889898
  },
  {
    pid: 3,
    pname: "Wonyoung Jang",
    pgender: "Female",
    pemail: "jwy318@gmail.com",
    phone: 87946559
  },
  {
    pid: 4,
    pname: "Karina",
    pgender: "Female",
    pemail: "karina56@gmail.com",
    phone: 78798658
  },
  {
    pid: 5,
    pname: "Lucas Kim",
    pgender: "Male",
    pemail: "lucasK89@gmail.com",
    phone: 5669856
  }
]);

//Create plane collection
db.createCollection("plane", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["plid", "plmodel", "airline", "plcapacity"],
      properties: {
        plid: { bsonType: "int" },
        plname: { bsonType: "string" },
        airline: { bsonType: "string" },
        plcapacity: { bsonType: "int" }
      }
    }
  }
});
//Insert data into plane collection
db.plane.insertMany([
  {
    plid: 1,
    plmodel: "A380",
    airline: "Seoul Air",
    plcapacity: 100
  },
  {
    plid: 2,
    plmodel: "B747",
    airline: "Japan Air",
    plcapacity: 200
  },
  {
    plid: 3,
    plmodel: "B400",
    airline: "China Air",
    plcapacity: 150
  },
  {
    plid: 4,
    plmodel: "A775",
    airline: "American Air",
    plcapacity: 250
  },
  {
    plid: 5,
    plmodel: "B420",
    airline: "UK Air",
    plcapacity: 300
  }
]);

//Create destination collection
db.createCollection("destination", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["desid", "dep_city", "tran_city","arri_city"],
      properties: {
        desid: { bsonType: "int" },
        dep_city: { bsonType: "string" },
        tran_city: { bsonType: ["string", "null"] },
        arri_city: { bsonType: "string" }
      }
    }
  }
});

//Insert data into destination collection
db.destination.insertMany([
  {
    desid: 1,
    dep_city: "Seoul",
    tran_city: "Bangkok",
    arri_city: "London"
  },
  {
    desid: 2,
    dep_city: "Bangkok",
    tran_city: "Paris",
    arri_city: "New York"
  },
  {
    desid: 3,
    dep_city: "Tokyo",
    tran_city: null,
    arri_city: "Seoul"
  },
  {
    desid: 4,
    dep_city: "Bejing",
    tran_city: "Yangon",
    arri_city: "Bangkok"
  },
  {
    desid: 5,
    dep_city: "Yangon",
    tran_city: null,
    arri_city: "Seoul"
  }
]);

//Create Schedule collection
db.createCollection("schedule", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["sid", "desSid", "dep_time", "arri_time"],
      properties: {
        sid: { bsonType: "int" },
        desSid: { bsonType: "int" },
        dep_time: { bsonType: "date" },
        arri_time: { bsonType: "date" }
      }
    }
  }
});
//Insert data into schedule collection
db.schedule.insertMany([
  {
    sid: 1,
    desSid: 1,
    dep_time: new Date("2025-06-01T09:00:00Z"),
    arri_time: new Date("2025-06-02T02:00:00Z")
  },
  {
    sid: 2,
    desSid: 2,
    dep_time: new Date("2025-06-05T07:30:00Z"),
    arri_time: new Date("2025-06-06T05:30:00Z")
  },
  {
    sid: 3,
    desSid: 3,
    dep_time: new Date("2025-06-10T06:30:00Z"),
    arri_time: new Date("2025-06-10T09:30:00Z")
  },
  {
    sid: 4,
    desSid: 2,
    dep_time: new Date("2025-06-14T08:30:00Z"),
    arri_time: new Date("2025-06-15T14:30:00Z")
  },
  {
    sid: 5,
    desSid: 4,
    dep_time: new Date("2025-06-23T10:00:00Z"),
    arri_time: new Date("2025-06-25T01:00:00Z")
  },
  {
    sid: 6,
    desSid: 5,
    dep_time: new Date("2025-06-23T10:00:00Z"),
    arri_time: new Date("2025-06-25T01:00:00Z")
  }
]);

//Create ticket collection
db.createCollection("ticket", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["tid", "ptid", "planeTid", "ttype", "seatno", "stid"],
      properties: {
        tid: { bsonType: "int" }, 
        ptid: { bsonType: "int"}, // passenger id
        planeTid: { bsonType: "int" }, // plane id
        ttype: { enum: ["Eco", "Business", "First_Class"], },
        seatno: { bsonType: "string" },
        stid: { bsonType: "int" } // schedule id
      }
    }
  }
});

//Insert data into ticket collection
db.ticket.insertMany([
  {
    tid: 1,
    ptid: 1,
    planeTid: 2,
    ttype: "Business",
    seatno: "20A",
    stid: 2
  },
  {
    tid: 2,
    ptid: 2,
    planeTid: 1,
    ttype: "Eco",
    seatno: "22B",
    stid: 1
  },
  {
    tid: 3,
    ptid: 3,
    planeTid: 1,
    ttype: "First_Class",
    seatno: "2J",
    stid: 3
  },
  {
    tid: 4,
    ptid: 4,
    planeTid: 4,
    ttype: "Business",
    seatno: "20H",
    stid: 4
  },
  {
    tid: 5,
    ptid: 5,
    planeTid: 5,
    ttype: "Eco",
    seatno: "36C",
    stid: 5
  },
  {
    tid: 6,
    ptid: 3,
    planeTid: 3,
    ttype: "First_Class",
    seatno: "3A",
    stid: 1
  },
  {
    tid: 7,
    ptid: 1,
    planeTid: 4,
    ttype: "First_Class",
    seatno: "6J",
    stid: 5
  }
]);

//Create pilot collection
db.createCollection("pilot", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["pilid", "pilname", "piltype", "asgp"],
      properties: {
        pilid: { bsonType: "int" },
        pilname: { bsonType: "string" },
        piltype: { enum: ["Main", "Copilot"], },
        asgp: { bsonType: "int" } // plane id
      }
    }
  }
});


//Insert data into pilot collection
db.pilot.insertMany([
  {
    pilid: 1,
    pilname: "James Charles",
    piltype: "Main",
    asgp: 1
  },
  {
    pilid: 2,
    pilname: "Alex Peni",
    piltype: "Copilot",
    asgp: 1
  },
  {
    pilid: 3,
    pilname: "Zhao Yun",
    piltype: "Main",
    asgp: 2
  },
  {
    pilid: 4,
    pilname: "Guan Yu",
    piltype: "Copilot",
    asgp: 2
  }
]);

//Create privilege collection
db.createCollection("privilege", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["tid"],
      properties: {
        tid: { bsonType: "int" },
        extra_bag: { bsonType: "bool" },
        lounge: { bsonType: "bool" },
        buffet: { bsonType: "bool" },
        chauffeur: { bsonType: "bool" },
        private_room: { bsonType: "bool" }
      }
    }
  }
});

//Insert data into privilege collection
db.privilege.insertMany([
  {
    tid: 1,
    extra_bag: true,
    lounge: true,
    buffet: true,
    chauffeur: false,
    private_room: false
  },
  {
    tid: 2,
    extra_bag: false,
    lounge: false,
    buffet: false,
    chauffeur: false,
    private_room: false
  },
  {
    tid: 3,
    extra_bag: true,
    lounge: true,
    buffet: true,
    chauffeur: true,
    private_room: true
  }

]);

//Task 1
db.ticket.aggregate([
  {$lookup: { from: "passenger", localField: "ptid", foreignField: "pid", as: "passenger"}},
  { $unwind: "$passenger" },
 

  {$lookup: {from: "plane", localField: "planeTid", foreignField: "plid", as: "plane"}},
  { $unwind: "$plane" },

  {$lookup: {from: "schedule", localField: "stid", foreignField: "sid", as: "schedule"}},
  { $unwind: "$schedule" },

  {$lookup: {from: "destination", localField: "schedule.desSid", foreignField: "desid", as: "destination"}},
  { $unwind: "$destination" },

  {$match : { "passenger.pname": "Wonyoung Jang" }},

  {
    $project: {_id: 0, Name: "$passenger.pname", Plane : "$plane.plmodel", From: "$destination.dep_city", To: "$destination.arri_city", Ticket_type: "$ttype", Departure: "$schedule.dep_time", Arrival: "$schedule.arri_time"}
  }
]);

//Task 2
db.pilot.aggregate([
  {
    $project: {_id : 0, id: "$pilid", name: "$pilname",role: "$piltype"}
  },
  {
    $unionWith: 
    { coll: "passenger",
      pipeline: [
        {
          $project: { _id: 0 , id: "$pid", name: "$pname", role: { $literal: "passenger" }}
        }
      ]
    }
  }
]);

//Task 3
db.ticket.aggregate([
  { $match: { ttype: "First_Class" } },
  {
    $lookup: {
      from: "privilege",
      localField: "tid",
      foreignField: "tid",
      as: "Privileges"
    }
  },

  { $unwind: "$Privileges" },

  {
    $project: {
      _id: 0,
      tid: 1,
      ptid: 1,
      planeTid: 1,
      ttype: 1,
      seatno: 1,
      stid: 1,
      extra_bag: "$Privileges.extra_bag",
      lounge: "$Privileges.lounge",
      buffet: "$Privileges.buffet",
      chauffeur: "$Privileges.chauffeur",
      private_room: "$Privileges.private_room"
    }
  }
]);

//Task 4
db.schedule.aggregate([
  { $lookup: { from: "destination", localField: "desSid", foreignField: "desid", as: "destination"}},
  {$unwind: "$destination"},

  {
    $addFields: {
      flight_duration_hours: {
        $divide: [
          { $subtract: ["$arri_time", "$dep_time"] }, 3600000
        ]
      }
    }
  },
  { $match: { flight_duration_hours: { $gt: 20 } }},
  {
    $project: {
      _id: 0,
      sid: 1,
      from: "$destination.dep_city",
      to: "$destination.arri_city",
      departure_time: "$dep_time",
      arrival_time: "$arri_time",
      flight_duration_hours:"$flight_duration_hours"
    }
  }
]);

//Task 5
db.ticket.aggregate([
  {$match: { ttype: "First_Class" }},
  {
    $lookup: {
      from: "passenger",
      localField: "ptid",
      foreignField: "pid",
      as: "passenger"
    }
  },
  { $unwind: "$passenger"},
  {
    $group: {
      _id: {
        name: "$passenger.pname",
        ttype: "$ttype"
      },
      ticket_count: { $sum: 1 }
    }
  },
  {
    $setWindowFields: {
      partitionBy: "$_id.ttype",
      sortBy: { ticket_count: -1 },
      output: {
        Rank_by_ticket_count: { $rank: {} }
      }
    }
  },
  {
    $project: {
      _id: 0,
      Name: "$_id.name",
      Ticket_Type: "$_id.ttype",
      ticket_count: 1,
      Rank_by_ticket_count: 1
    }
  }
]);