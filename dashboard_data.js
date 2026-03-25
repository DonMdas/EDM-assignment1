window.SPToursDashboardData = {
  "meta": {
    "title": "SPTours Enterprise BI Dashboard",
    "created_by": "Don Das",
    "presented_to": "Prof. Pankaj Roy Gupta",
    "source": "MySQL: SPTours_Database",
    "requirements_covered": [
      "Q11: number of bookings per destination + intelligence insights",
      "Q12: customer ratings/feedback correlated with destinations and hotels"
    ]
  },
  "filters": {
    "destinations": [
      "Bangkok",
      "Berlin",
      "Cairo",
      "Cape Town",
      "Dublin",
      "Istanbul",
      "London",
      "Mexico City",
      "Moscow",
      "New York",
      "Paris",
      "Rome",
      "Shanghai",
      "Sydney",
      "Tokyo",
      "Unknown"
    ],
    "statuses": [
      "Completed",
      "Planned"
    ],
    "ratings": [
      1,
      2,
      3,
      4,
      5
    ]
  },
  "tables": {
    "sptours_attractions_table": [
      {
        "attraction_id": 1,
        "travel_plan_id": 1,
        "name": "Attraction1",
        "location": "City1",
        "entry_fee": 10.0
      },
      {
        "attraction_id": 2,
        "travel_plan_id": 2,
        "name": "Attraction2",
        "location": "City2",
        "entry_fee": 20.0
      },
      {
        "attraction_id": 3,
        "travel_plan_id": 3,
        "name": "Attraction3",
        "location": "City3",
        "entry_fee": 30.0
      },
      {
        "attraction_id": 4,
        "travel_plan_id": 4,
        "name": "Attraction4",
        "location": "City4",
        "entry_fee": 40.0
      },
      {
        "attraction_id": 5,
        "travel_plan_id": 5,
        "name": "Attraction5",
        "location": "City5",
        "entry_fee": 50.0
      },
      {
        "attraction_id": 6,
        "travel_plan_id": 6,
        "name": "Attraction6",
        "location": "City6",
        "entry_fee": 60.0
      },
      {
        "attraction_id": 7,
        "travel_plan_id": 7,
        "name": "Attraction7",
        "location": "City7",
        "entry_fee": 70.0
      },
      {
        "attraction_id": 8,
        "travel_plan_id": 8,
        "name": "Attraction8",
        "location": "City8",
        "entry_fee": 80.0
      },
      {
        "attraction_id": 9,
        "travel_plan_id": 9,
        "name": "Attraction9",
        "location": "City9",
        "entry_fee": 90.0
      },
      {
        "attraction_id": 10,
        "travel_plan_id": 10,
        "name": "Attraction10",
        "location": "City10",
        "entry_fee": 100.0
      },
      {
        "attraction_id": 11,
        "travel_plan_id": 11,
        "name": "Attraction11",
        "location": "City11",
        "entry_fee": 110.0
      },
      {
        "attraction_id": 12,
        "travel_plan_id": 12,
        "name": "Attraction12",
        "location": "City12",
        "entry_fee": 120.0
      },
      {
        "attraction_id": 13,
        "travel_plan_id": 13,
        "name": "Attraction13",
        "location": "City13",
        "entry_fee": 130.0
      },
      {
        "attraction_id": 14,
        "travel_plan_id": 14,
        "name": "Attraction14",
        "location": "City14",
        "entry_fee": 140.0
      },
      {
        "attraction_id": 15,
        "travel_plan_id": 15,
        "name": "Attraction15",
        "location": "City15",
        "entry_fee": 150.0
      }
    ],
    "sptours_customer_feedback": [
      {
        "feedback_id": 1,
        "customer_id": 1,
        "travel_plan_id": 1,
        "comments": "Very satisfied",
        "rating": 5
      },
      {
        "feedback_id": 2,
        "customer_id": 2,
        "travel_plan_id": 2,
        "comments": "Very satisfied",
        "rating": 5
      },
      {
        "feedback_id": 3,
        "customer_id": 3,
        "travel_plan_id": 3,
        "comments": "Very satisfied",
        "rating": 5
      },
      {
        "feedback_id": 4,
        "customer_id": 4,
        "travel_plan_id": 4,
        "comments": "Very satisfied",
        "rating": 5
      },
      {
        "feedback_id": 5,
        "customer_id": 5,
        "travel_plan_id": 5,
        "comments": "Very satisfied",
        "rating": 5
      },
      {
        "feedback_id": 6,
        "customer_id": 6,
        "travel_plan_id": 6,
        "comments": "Satisfied",
        "rating": 4
      },
      {
        "feedback_id": 7,
        "customer_id": 7,
        "travel_plan_id": 7,
        "comments": "Satisfied",
        "rating": 4
      },
      {
        "feedback_id": 8,
        "customer_id": 8,
        "travel_plan_id": 8,
        "comments": "Satisfied",
        "rating": 4
      },
      {
        "feedback_id": 9,
        "customer_id": 9,
        "travel_plan_id": 9,
        "comments": "Satisfied",
        "rating": 4
      },
      {
        "feedback_id": 10,
        "customer_id": 10,
        "travel_plan_id": 10,
        "comments": "Satisfied",
        "rating": 4
      },
      {
        "feedback_id": 11,
        "customer_id": 11,
        "travel_plan_id": 11,
        "comments": "Average",
        "rating": 3
      },
      {
        "feedback_id": 12,
        "customer_id": 12,
        "travel_plan_id": 12,
        "comments": "Average",
        "rating": 3
      },
      {
        "feedback_id": 13,
        "customer_id": 13,
        "travel_plan_id": 13,
        "comments": "Average",
        "rating": 3
      },
      {
        "feedback_id": 14,
        "customer_id": 14,
        "travel_plan_id": 14,
        "comments": "Average",
        "rating": 3
      },
      {
        "feedback_id": 15,
        "customer_id": 15,
        "travel_plan_id": 15,
        "comments": "Average",
        "rating": 3
      },
      {
        "feedback_id": 16,
        "customer_id": 16,
        "travel_plan_id": 16,
        "comments": "Disappointed",
        "rating": 2
      },
      {
        "feedback_id": 17,
        "customer_id": 17,
        "travel_plan_id": 17,
        "comments": "Disappointed",
        "rating": 2
      },
      {
        "feedback_id": 18,
        "customer_id": 18,
        "travel_plan_id": 18,
        "comments": "Disappointed",
        "rating": 2
      },
      {
        "feedback_id": 19,
        "customer_id": 19,
        "travel_plan_id": 19,
        "comments": "Disappointed",
        "rating": 2
      },
      {
        "feedback_id": 20,
        "customer_id": 20,
        "travel_plan_id": 20,
        "comments": "Disappointed",
        "rating": 2
      }
    ],
    "sptours_customers_table": [
      {
        "customer_id": 1,
        "first_name": "John",
        "last_name": "Smith",
        "email": "user1@example.com",
        "phone_number": "1234567890",
        "address": "123 Main St"
      },
      {
        "customer_id": 2,
        "first_name": "Jane",
        "last_name": "Doe",
        "email": "user2@example.com",
        "phone_number": "1234567890",
        "address": "123 Main St"
      },
      {
        "customer_id": 3,
        "first_name": "Mary",
        "last_name": "Johnson",
        "email": "user3@example.com",
        "phone_number": "1234567890",
        "address": "123 Main St"
      },
      {
        "customer_id": 4,
        "first_name": "James",
        "last_name": "Williams",
        "email": "user4@example.com",
        "phone_number": "1234567890",
        "address": "123 Main St"
      },
      {
        "customer_id": 5,
        "first_name": "Patricia",
        "last_name": "Brown",
        "email": "user5@example.com",
        "phone_number": "1234567890",
        "address": "123 Main St"
      },
      {
        "customer_id": 6,
        "first_name": "Robert",
        "last_name": "Jones",
        "email": "user6@example.com",
        "phone_number": "1234567890",
        "address": "123 Main St"
      },
      {
        "customer_id": 7,
        "first_name": "Linda",
        "last_name": "Miller",
        "email": "user7@example.com",
        "phone_number": "1234567890",
        "address": "123 Main St"
      },
      {
        "customer_id": 8,
        "first_name": "Michael",
        "last_name": "Davis",
        "email": "user8@example.com",
        "phone_number": "1234567890",
        "address": "123 Main St"
      },
      {
        "customer_id": 9,
        "first_name": "Barbara",
        "last_name": "Garcia",
        "email": "user9@example.com",
        "phone_number": "1234567890",
        "address": "123 Main St"
      },
      {
        "customer_id": 10,
        "first_name": "William",
        "last_name": "Wilson",
        "email": "user10@example.com",
        "phone_number": "1234567890",
        "address": "123 Main St"
      },
      {
        "customer_id": 11,
        "first_name": "Elizabeth",
        "last_name": "Martinez",
        "email": "user11@example.com",
        "phone_number": "1234567890",
        "address": "123 Main St"
      },
      {
        "customer_id": 12,
        "first_name": "David",
        "last_name": "Anderson",
        "email": "user12@example.com",
        "phone_number": "1234567890",
        "address": "123 Main St"
      },
      {
        "customer_id": 13,
        "first_name": "Jennifer",
        "last_name": "Taylor",
        "email": "user13@example.com",
        "phone_number": "1234567890",
        "address": "123 Main St"
      },
      {
        "customer_id": 14,
        "first_name": "Richard",
        "last_name": "Thomas",
        "email": "user14@example.com",
        "phone_number": "1234567890",
        "address": "123 Main St"
      },
      {
        "customer_id": 15,
        "first_name": "Charles",
        "last_name": "Hernandez",
        "email": "user15@example.com",
        "phone_number": "1234567890",
        "address": "123 Main St"
      },
      {
        "customer_id": 16,
        "first_name": "Unknown",
        "last_name": "Unknown",
        "email": "placeholder16@sptours.com",
        "phone_number": null,
        "address": null
      },
      {
        "customer_id": 17,
        "first_name": "Unknown",
        "last_name": "Unknown",
        "email": "placeholder17@sptours.com",
        "phone_number": null,
        "address": null
      },
      {
        "customer_id": 18,
        "first_name": "Unknown",
        "last_name": "Unknown",
        "email": "placeholder18@sptours.com",
        "phone_number": null,
        "address": null
      },
      {
        "customer_id": 19,
        "first_name": "Unknown",
        "last_name": "Unknown",
        "email": "placeholder19@sptours.com",
        "phone_number": null,
        "address": null
      },
      {
        "customer_id": 20,
        "first_name": "Unknown",
        "last_name": "Unknown",
        "email": "placeholder20@sptours.com",
        "phone_number": null,
        "address": null
      }
    ],
    "sptours_guides_table": [
      {
        "guide_id": 1,
        "first_name": "Ron",
        "last_name": "David",
        "languages": "English",
        "available": "No",
        "rating": 0.0
      },
      {
        "guide_id": 2,
        "first_name": "Mustafa",
        "last_name": "Khan",
        "languages": "English",
        "available": "No",
        "rating": 0.0
      },
      {
        "guide_id": 3,
        "first_name": "Rickey",
        "last_name": "Ross",
        "languages": "English",
        "available": "No",
        "rating": 0.0
      },
      {
        "guide_id": 4,
        "first_name": "Mohan",
        "last_name": "Gupta",
        "languages": "English",
        "available": "No",
        "rating": 0.0
      },
      {
        "guide_id": 5,
        "first_name": "Natasha",
        "last_name": "Robert",
        "languages": "English",
        "available": "No",
        "rating": 0.0
      },
      {
        "guide_id": 6,
        "first_name": "Manisha",
        "last_name": "Singh",
        "languages": "English",
        "available": "No",
        "rating": 0.0
      },
      {
        "guide_id": 7,
        "first_name": "Ritesh",
        "last_name": "Losanja",
        "languages": "English",
        "available": "No",
        "rating": 0.0
      },
      {
        "guide_id": 8,
        "first_name": "Kitika",
        "last_name": "Suman",
        "languages": "English",
        "available": "No",
        "rating": 0.0
      },
      {
        "guide_id": 9,
        "first_name": "Lukesh",
        "last_name": "Palit",
        "languages": "English",
        "available": "No",
        "rating": 0.0
      },
      {
        "guide_id": 10,
        "first_name": "Sohan",
        "last_name": "Roy",
        "languages": "English",
        "available": "No",
        "rating": 0.0
      },
      {
        "guide_id": 11,
        "first_name": "Raounak",
        "last_name": "Mallick",
        "languages": "Spanish",
        "available": "Yes",
        "rating": 0.0
      },
      {
        "guide_id": 12,
        "first_name": "Soshan",
        "last_name": "Khan",
        "languages": "Spanish",
        "available": "Yes",
        "rating": 0.0
      },
      {
        "guide_id": 13,
        "first_name": "Roshan",
        "last_name": "Singh",
        "languages": "Spanish",
        "available": "Yes",
        "rating": 0.0
      },
      {
        "guide_id": 14,
        "first_name": "Susi",
        "last_name": "Kumar",
        "languages": "Spanish",
        "available": "Yes",
        "rating": 0.0
      },
      {
        "guide_id": 15,
        "first_name": "Muskan",
        "last_name": "Malabar",
        "languages": "Spanish",
        "available": "Yes",
        "rating": 0.0
      }
    ],
    "sptours_hotel_bookings_table": [
      {
        "booking_id": 1,
        "hotel_name": "Hotel1",
        "travel_plan_id": 1,
        "check_in_date": "2024-04-21",
        "check_out_date": "2024-04-26",
        "room_type": "Standard"
      },
      {
        "booking_id": 2,
        "hotel_name": "Hotel2",
        "travel_plan_id": 2,
        "check_in_date": "2024-05-01",
        "check_out_date": "2024-05-06",
        "room_type": "Standard"
      },
      {
        "booking_id": 3,
        "hotel_name": "Hotel3",
        "travel_plan_id": 3,
        "check_in_date": "2024-05-11",
        "check_out_date": "2024-05-16",
        "room_type": "Standard"
      },
      {
        "booking_id": 4,
        "hotel_name": "Hotel4",
        "travel_plan_id": 4,
        "check_in_date": "2024-05-21",
        "check_out_date": "2024-05-26",
        "room_type": "Standard"
      },
      {
        "booking_id": 5,
        "hotel_name": "Hotel5",
        "travel_plan_id": 5,
        "check_in_date": "2024-05-31",
        "check_out_date": "2024-06-05",
        "room_type": "Standard"
      },
      {
        "booking_id": 6,
        "hotel_name": "Hotel6",
        "travel_plan_id": 6,
        "check_in_date": "2024-06-10",
        "check_out_date": "2024-06-15",
        "room_type": "Standard"
      },
      {
        "booking_id": 7,
        "hotel_name": "Hotel7",
        "travel_plan_id": 7,
        "check_in_date": "2024-06-20",
        "check_out_date": "2024-06-25",
        "room_type": "Standard"
      },
      {
        "booking_id": 8,
        "hotel_name": "Hotel8",
        "travel_plan_id": 8,
        "check_in_date": "2024-06-30",
        "check_out_date": "2024-07-05",
        "room_type": "Standard"
      },
      {
        "booking_id": 9,
        "hotel_name": "Hotel9",
        "travel_plan_id": 9,
        "check_in_date": "2024-07-10",
        "check_out_date": "2024-07-15",
        "room_type": "Standard"
      },
      {
        "booking_id": 10,
        "hotel_name": "Hotel10",
        "travel_plan_id": 10,
        "check_in_date": "2024-07-20",
        "check_out_date": "2024-07-25",
        "room_type": "Standard"
      },
      {
        "booking_id": 11,
        "hotel_name": "Hotel11",
        "travel_plan_id": 11,
        "check_in_date": "2024-07-30",
        "check_out_date": "2024-08-04",
        "room_type": "Standard"
      },
      {
        "booking_id": 12,
        "hotel_name": "Hotel12",
        "travel_plan_id": 12,
        "check_in_date": "2024-08-09",
        "check_out_date": "2024-08-14",
        "room_type": "Standard"
      },
      {
        "booking_id": 13,
        "hotel_name": "Hotel13",
        "travel_plan_id": 13,
        "check_in_date": "2024-08-19",
        "check_out_date": "2024-08-24",
        "room_type": "Standard"
      },
      {
        "booking_id": 14,
        "hotel_name": "Hotel14",
        "travel_plan_id": 14,
        "check_in_date": "2024-08-29",
        "check_out_date": "2024-09-03",
        "room_type": "Standard"
      },
      {
        "booking_id": 15,
        "hotel_name": "Hotel15",
        "travel_plan_id": 15,
        "check_in_date": "2024-09-08",
        "check_out_date": "2024-09-13",
        "room_type": "Standard"
      }
    ],
    "sptours_payments_table": [
      {
        "payment_id": 1,
        "travel_plan_id": 1,
        "amount": 100.0,
        "payment_date": "2024-04-21",
        "payment_method": "Credit Card",
        "payment_details": null
      },
      {
        "payment_id": 2,
        "travel_plan_id": 2,
        "amount": 100.0,
        "payment_date": "2024-04-22",
        "payment_method": "Credit Card",
        "payment_details": null
      },
      {
        "payment_id": 3,
        "travel_plan_id": 3,
        "amount": 100.0,
        "payment_date": "2024-04-23",
        "payment_method": "Credit Card",
        "payment_details": null
      },
      {
        "payment_id": 4,
        "travel_plan_id": 4,
        "amount": 100.0,
        "payment_date": "2024-04-24",
        "payment_method": "Credit Card",
        "payment_details": null
      },
      {
        "payment_id": 5,
        "travel_plan_id": 5,
        "amount": 100.0,
        "payment_date": "2024-04-25",
        "payment_method": "Credit Card",
        "payment_details": null
      },
      {
        "payment_id": 6,
        "travel_plan_id": 6,
        "amount": 100.0,
        "payment_date": "2024-04-26",
        "payment_method": "Credit Card",
        "payment_details": null
      },
      {
        "payment_id": 7,
        "travel_plan_id": 7,
        "amount": 100.0,
        "payment_date": "2024-04-27",
        "payment_method": "Credit Card",
        "payment_details": null
      },
      {
        "payment_id": 8,
        "travel_plan_id": 8,
        "amount": 100.0,
        "payment_date": "2024-04-28",
        "payment_method": "Credit Card",
        "payment_details": null
      },
      {
        "payment_id": 9,
        "travel_plan_id": 9,
        "amount": 100.0,
        "payment_date": "2024-04-29",
        "payment_method": "Credit Card",
        "payment_details": null
      },
      {
        "payment_id": 10,
        "travel_plan_id": 10,
        "amount": 100.0,
        "payment_date": "2024-04-30",
        "payment_method": "Credit Card",
        "payment_details": null
      },
      {
        "payment_id": 11,
        "travel_plan_id": 11,
        "amount": 100.0,
        "payment_date": "2024-05-01",
        "payment_method": "Credit Card",
        "payment_details": null
      },
      {
        "payment_id": 12,
        "travel_plan_id": 12,
        "amount": 100.0,
        "payment_date": "2024-05-02",
        "payment_method": "Credit Card",
        "payment_details": null
      },
      {
        "payment_id": 13,
        "travel_plan_id": 13,
        "amount": 100.0,
        "payment_date": "2024-05-03",
        "payment_method": "Credit Card",
        "payment_details": null
      },
      {
        "payment_id": 14,
        "travel_plan_id": 14,
        "amount": 100.0,
        "payment_date": "2024-05-04",
        "payment_method": "Credit Card",
        "payment_details": null
      },
      {
        "payment_id": 15,
        "travel_plan_id": 15,
        "amount": 100.0,
        "payment_date": "2024-05-05",
        "payment_method": "Credit Card",
        "payment_details": null
      }
    ],
    "sptours_transport_bookings_table": [
      {
        "booking_id": 1,
        "travel_plan_id": 1,
        "transport_type": "Flight",
        "departure_date": "2024-04-21",
        "return_date": "2024-04-26",
        "details": "Flight Details"
      },
      {
        "booking_id": 2,
        "travel_plan_id": 2,
        "transport_type": "Flight",
        "departure_date": "2024-05-01",
        "return_date": "2024-05-06",
        "details": "Flight Details"
      },
      {
        "booking_id": 3,
        "travel_plan_id": 3,
        "transport_type": "Flight",
        "departure_date": "2024-05-11",
        "return_date": "2024-05-16",
        "details": "Flight Details"
      },
      {
        "booking_id": 4,
        "travel_plan_id": 4,
        "transport_type": "Flight",
        "departure_date": "2024-05-21",
        "return_date": "2024-05-26",
        "details": "Flight Details"
      },
      {
        "booking_id": 5,
        "travel_plan_id": 5,
        "transport_type": "Flight",
        "departure_date": "2024-05-31",
        "return_date": "2024-06-05",
        "details": "Flight Details"
      },
      {
        "booking_id": 6,
        "travel_plan_id": 6,
        "transport_type": "Flight",
        "departure_date": "2024-06-10",
        "return_date": "2024-06-15",
        "details": "Flight Details"
      },
      {
        "booking_id": 7,
        "travel_plan_id": 7,
        "transport_type": "Flight",
        "departure_date": "2024-06-20",
        "return_date": "2024-06-25",
        "details": "Flight Details"
      },
      {
        "booking_id": 8,
        "travel_plan_id": 8,
        "transport_type": "Flight",
        "departure_date": "2024-06-30",
        "return_date": "2024-07-05",
        "details": "Flight Details"
      },
      {
        "booking_id": 9,
        "travel_plan_id": 9,
        "transport_type": "Flight",
        "departure_date": "2024-07-10",
        "return_date": "2024-07-15",
        "details": "Flight Details"
      },
      {
        "booking_id": 10,
        "travel_plan_id": 10,
        "transport_type": "Flight",
        "departure_date": "2024-07-20",
        "return_date": "2024-07-25",
        "details": "Flight Details"
      },
      {
        "booking_id": 11,
        "travel_plan_id": 11,
        "transport_type": "Flight",
        "departure_date": "2024-07-30",
        "return_date": "2024-08-04",
        "details": "Flight Details"
      },
      {
        "booking_id": 12,
        "travel_plan_id": 12,
        "transport_type": "Flight",
        "departure_date": "2024-08-09",
        "return_date": "2024-08-14",
        "details": "Flight Details"
      },
      {
        "booking_id": 13,
        "travel_plan_id": 13,
        "transport_type": "Flight",
        "departure_date": "2024-08-19",
        "return_date": "2024-08-24",
        "details": "Flight Details"
      },
      {
        "booking_id": 14,
        "travel_plan_id": 14,
        "transport_type": "Flight",
        "departure_date": "2024-08-29",
        "return_date": "2024-09-03",
        "details": "Flight Details"
      },
      {
        "booking_id": 15,
        "travel_plan_id": 15,
        "transport_type": "Flight",
        "departure_date": "2024-09-08",
        "return_date": "2024-09-13",
        "details": "Flight Details"
      }
    ],
    "sptours_travel_plans_table": [
      {
        "travel_plan_id": 1,
        "customer_id": 1,
        "destination": "Paris",
        "start_date": "2024-04-21",
        "end_date": "2024-04-26",
        "status": "Planned",
        "guide_id": null
      },
      {
        "travel_plan_id": 2,
        "customer_id": 2,
        "destination": "London",
        "start_date": "2024-05-01",
        "end_date": "2024-05-06",
        "status": "Planned",
        "guide_id": null
      },
      {
        "travel_plan_id": 3,
        "customer_id": 3,
        "destination": "New York",
        "start_date": "2024-05-11",
        "end_date": "2024-05-16",
        "status": "Planned",
        "guide_id": null
      },
      {
        "travel_plan_id": 4,
        "customer_id": 4,
        "destination": "Berlin",
        "start_date": "2024-05-21",
        "end_date": "2024-05-26",
        "status": "Planned",
        "guide_id": null
      },
      {
        "travel_plan_id": 5,
        "customer_id": 5,
        "destination": "Tokyo",
        "start_date": "2024-05-31",
        "end_date": "2024-06-05",
        "status": "Planned",
        "guide_id": null
      },
      {
        "travel_plan_id": 6,
        "customer_id": 6,
        "destination": "Sydney",
        "start_date": "2024-06-10",
        "end_date": "2024-06-15",
        "status": "Planned",
        "guide_id": null
      },
      {
        "travel_plan_id": 7,
        "customer_id": 7,
        "destination": "Rome",
        "start_date": "2024-06-20",
        "end_date": "2024-06-25",
        "status": "Planned",
        "guide_id": null
      },
      {
        "travel_plan_id": 8,
        "customer_id": 8,
        "destination": "Cairo",
        "start_date": "2024-06-30",
        "end_date": "2024-07-05",
        "status": "Planned",
        "guide_id": null
      },
      {
        "travel_plan_id": 9,
        "customer_id": 9,
        "destination": "Bangkok",
        "start_date": "2024-07-10",
        "end_date": "2024-07-15",
        "status": "Planned",
        "guide_id": null
      },
      {
        "travel_plan_id": 10,
        "customer_id": 10,
        "destination": "Istanbul",
        "start_date": "2024-07-20",
        "end_date": "2024-07-25",
        "status": "Completed",
        "guide_id": null
      },
      {
        "travel_plan_id": 11,
        "customer_id": 11,
        "destination": "Dublin",
        "start_date": "2024-07-30",
        "end_date": "2024-08-04",
        "status": "Planned",
        "guide_id": null
      },
      {
        "travel_plan_id": 12,
        "customer_id": 12,
        "destination": "Moscow",
        "start_date": "2024-08-09",
        "end_date": "2024-08-14",
        "status": "Planned",
        "guide_id": null
      },
      {
        "travel_plan_id": 13,
        "customer_id": 13,
        "destination": "Shanghai",
        "start_date": "2024-08-19",
        "end_date": "2024-08-24",
        "status": "Planned",
        "guide_id": null
      },
      {
        "travel_plan_id": 14,
        "customer_id": 14,
        "destination": "Mexico City",
        "start_date": "2024-08-29",
        "end_date": "2024-09-03",
        "status": "Planned",
        "guide_id": null
      },
      {
        "travel_plan_id": 15,
        "customer_id": 15,
        "destination": "Cape Town",
        "start_date": "2024-09-08",
        "end_date": "2024-09-13",
        "status": "Planned",
        "guide_id": null
      },
      {
        "travel_plan_id": 16,
        "customer_id": 16,
        "destination": "Unknown",
        "start_date": "2024-01-01",
        "end_date": "2024-01-01",
        "status": "Planned",
        "guide_id": null
      },
      {
        "travel_plan_id": 17,
        "customer_id": 17,
        "destination": "Unknown",
        "start_date": "2024-01-01",
        "end_date": "2024-01-01",
        "status": "Planned",
        "guide_id": null
      },
      {
        "travel_plan_id": 18,
        "customer_id": 18,
        "destination": "Unknown",
        "start_date": "2024-01-01",
        "end_date": "2024-01-01",
        "status": "Planned",
        "guide_id": null
      },
      {
        "travel_plan_id": 19,
        "customer_id": 19,
        "destination": "Unknown",
        "start_date": "2024-01-01",
        "end_date": "2024-01-01",
        "status": "Planned",
        "guide_id": null
      },
      {
        "travel_plan_id": 20,
        "customer_id": 20,
        "destination": "Unknown",
        "start_date": "2024-01-01",
        "end_date": "2024-01-01",
        "status": "Planned",
        "guide_id": null
      }
    ]
  },
  "visuals": {
    "bookings_by_destination": [
      {
        "destination": "Unknown",
        "booking_count": 5,
        "market_share_pct": 25.0
      },
      {
        "destination": "Bangkok",
        "booking_count": 1,
        "market_share_pct": 5.0
      },
      {
        "destination": "Cairo",
        "booking_count": 1,
        "market_share_pct": 5.0
      },
      {
        "destination": "Berlin",
        "booking_count": 1,
        "market_share_pct": 5.0
      },
      {
        "destination": "Dublin",
        "booking_count": 1,
        "market_share_pct": 5.0
      },
      {
        "destination": "Istanbul",
        "booking_count": 1,
        "market_share_pct": 5.0
      },
      {
        "destination": "London",
        "booking_count": 1,
        "market_share_pct": 5.0
      },
      {
        "destination": "Cape Town",
        "booking_count": 1,
        "market_share_pct": 5.0
      },
      {
        "destination": "Mexico City",
        "booking_count": 1,
        "market_share_pct": 5.0
      },
      {
        "destination": "Moscow",
        "booking_count": 1,
        "market_share_pct": 5.0
      },
      {
        "destination": "Paris",
        "booking_count": 1,
        "market_share_pct": 5.0
      },
      {
        "destination": "New York",
        "booking_count": 1,
        "market_share_pct": 5.0
      },
      {
        "destination": "Rome",
        "booking_count": 1,
        "market_share_pct": 5.0
      },
      {
        "destination": "Shanghai",
        "booking_count": 1,
        "market_share_pct": 5.0
      },
      {
        "destination": "Sydney",
        "booking_count": 1,
        "market_share_pct": 5.0
      },
      {
        "destination": "Tokyo",
        "booking_count": 1,
        "market_share_pct": 5.0
      }
    ],
    "status_by_destination": [
      {
        "destination": "Bangkok",
        "status": "Planned",
        "count": 1
      },
      {
        "destination": "Berlin",
        "status": "Planned",
        "count": 1
      },
      {
        "destination": "Cairo",
        "status": "Planned",
        "count": 1
      },
      {
        "destination": "Cape Town",
        "status": "Planned",
        "count": 1
      },
      {
        "destination": "Dublin",
        "status": "Planned",
        "count": 1
      },
      {
        "destination": "Istanbul",
        "status": "Completed",
        "count": 1
      },
      {
        "destination": "London",
        "status": "Planned",
        "count": 1
      },
      {
        "destination": "Mexico City",
        "status": "Planned",
        "count": 1
      },
      {
        "destination": "Moscow",
        "status": "Planned",
        "count": 1
      },
      {
        "destination": "New York",
        "status": "Planned",
        "count": 1
      },
      {
        "destination": "Paris",
        "status": "Planned",
        "count": 1
      },
      {
        "destination": "Rome",
        "status": "Planned",
        "count": 1
      },
      {
        "destination": "Shanghai",
        "status": "Planned",
        "count": 1
      },
      {
        "destination": "Sydney",
        "status": "Planned",
        "count": 1
      },
      {
        "destination": "Tokyo",
        "status": "Planned",
        "count": 1
      },
      {
        "destination": "Unknown",
        "status": "Planned",
        "count": 5
      }
    ],
    "hotel_diversity": [
      {
        "destination": "Bangkok",
        "avg_hotels_per_plan": 1.0
      },
      {
        "destination": "Berlin",
        "avg_hotels_per_plan": 1.0
      },
      {
        "destination": "Cairo",
        "avg_hotels_per_plan": 1.0
      },
      {
        "destination": "Cape Town",
        "avg_hotels_per_plan": 1.0
      },
      {
        "destination": "Dublin",
        "avg_hotels_per_plan": 1.0
      },
      {
        "destination": "Istanbul",
        "avg_hotels_per_plan": 1.0
      },
      {
        "destination": "London",
        "avg_hotels_per_plan": 1.0
      },
      {
        "destination": "Mexico City",
        "avg_hotels_per_plan": 1.0
      },
      {
        "destination": "Moscow",
        "avg_hotels_per_plan": 1.0
      },
      {
        "destination": "New York",
        "avg_hotels_per_plan": 1.0
      },
      {
        "destination": "Paris",
        "avg_hotels_per_plan": 1.0
      },
      {
        "destination": "Rome",
        "avg_hotels_per_plan": 1.0
      },
      {
        "destination": "Shanghai",
        "avg_hotels_per_plan": 1.0
      },
      {
        "destination": "Sydney",
        "avg_hotels_per_plan": 1.0
      },
      {
        "destination": "Tokyo",
        "avg_hotels_per_plan": 1.0
      },
      {
        "destination": "Unknown",
        "avg_hotels_per_plan": 0.0
      }
    ],
    "ratings_by_destination": [
      {
        "destination": "Berlin",
        "avg_rating": 5.0,
        "review_count": 1,
        "min_rating": 5,
        "max_rating": 5
      },
      {
        "destination": "London",
        "avg_rating": 5.0,
        "review_count": 1,
        "min_rating": 5,
        "max_rating": 5
      },
      {
        "destination": "Paris",
        "avg_rating": 5.0,
        "review_count": 1,
        "min_rating": 5,
        "max_rating": 5
      },
      {
        "destination": "New York",
        "avg_rating": 5.0,
        "review_count": 1,
        "min_rating": 5,
        "max_rating": 5
      },
      {
        "destination": "Tokyo",
        "avg_rating": 5.0,
        "review_count": 1,
        "min_rating": 5,
        "max_rating": 5
      },
      {
        "destination": "Istanbul",
        "avg_rating": 4.0,
        "review_count": 1,
        "min_rating": 4,
        "max_rating": 4
      },
      {
        "destination": "Cairo",
        "avg_rating": 4.0,
        "review_count": 1,
        "min_rating": 4,
        "max_rating": 4
      },
      {
        "destination": "Bangkok",
        "avg_rating": 4.0,
        "review_count": 1,
        "min_rating": 4,
        "max_rating": 4
      },
      {
        "destination": "Sydney",
        "avg_rating": 4.0,
        "review_count": 1,
        "min_rating": 4,
        "max_rating": 4
      },
      {
        "destination": "Rome",
        "avg_rating": 4.0,
        "review_count": 1,
        "min_rating": 4,
        "max_rating": 4
      },
      {
        "destination": "Cape Town",
        "avg_rating": 3.0,
        "review_count": 1,
        "min_rating": 3,
        "max_rating": 3
      },
      {
        "destination": "Dublin",
        "avg_rating": 3.0,
        "review_count": 1,
        "min_rating": 3,
        "max_rating": 3
      },
      {
        "destination": "Mexico City",
        "avg_rating": 3.0,
        "review_count": 1,
        "min_rating": 3,
        "max_rating": 3
      },
      {
        "destination": "Moscow",
        "avg_rating": 3.0,
        "review_count": 1,
        "min_rating": 3,
        "max_rating": 3
      },
      {
        "destination": "Shanghai",
        "avg_rating": 3.0,
        "review_count": 1,
        "min_rating": 3,
        "max_rating": 3
      },
      {
        "destination": "Unknown",
        "avg_rating": 2.0,
        "review_count": 5,
        "min_rating": 2,
        "max_rating": 2
      }
    ],
    "ratings_by_hotel_destination": [
      {
        "destination": "Bangkok",
        "hotel_name": "Hotel9",
        "avg_rating": 4.0,
        "review_count": 1
      },
      {
        "destination": "Berlin",
        "hotel_name": "Hotel4",
        "avg_rating": 5.0,
        "review_count": 1
      },
      {
        "destination": "Cairo",
        "hotel_name": "Hotel8",
        "avg_rating": 4.0,
        "review_count": 1
      },
      {
        "destination": "Cape Town",
        "hotel_name": "Hotel15",
        "avg_rating": 3.0,
        "review_count": 1
      },
      {
        "destination": "Dublin",
        "hotel_name": "Hotel11",
        "avg_rating": 3.0,
        "review_count": 1
      },
      {
        "destination": "Istanbul",
        "hotel_name": "Hotel10",
        "avg_rating": 4.0,
        "review_count": 1
      },
      {
        "destination": "London",
        "hotel_name": "Hotel2",
        "avg_rating": 5.0,
        "review_count": 1
      },
      {
        "destination": "Mexico City",
        "hotel_name": "Hotel14",
        "avg_rating": 3.0,
        "review_count": 1
      },
      {
        "destination": "Moscow",
        "hotel_name": "Hotel12",
        "avg_rating": 3.0,
        "review_count": 1
      },
      {
        "destination": "New York",
        "hotel_name": "Hotel3",
        "avg_rating": 5.0,
        "review_count": 1
      },
      {
        "destination": "Paris",
        "hotel_name": "Hotel1",
        "avg_rating": 5.0,
        "review_count": 1
      },
      {
        "destination": "Rome",
        "hotel_name": "Hotel7",
        "avg_rating": 4.0,
        "review_count": 1
      },
      {
        "destination": "Shanghai",
        "hotel_name": "Hotel13",
        "avg_rating": 3.0,
        "review_count": 1
      },
      {
        "destination": "Sydney",
        "hotel_name": "Hotel6",
        "avg_rating": 4.0,
        "review_count": 1
      },
      {
        "destination": "Tokyo",
        "hotel_name": "Hotel5",
        "avg_rating": 5.0,
        "review_count": 1
      },
      {
        "destination": "Unknown",
        "hotel_name": null,
        "avg_rating": 2.0,
        "review_count": 5
      }
    ],
    "rating_distribution": [
      {
        "rating": 2,
        "count": 5
      },
      {
        "rating": 3,
        "count": 5
      },
      {
        "rating": 4,
        "count": 5
      },
      {
        "rating": 5,
        "count": 5
      }
    ],
    "transport_split": [
      {
        "transport_type": "Flight",
        "count": 15
      }
    ]
  },
  "insights": [
    "Top booking destination is Unknown with 5 bookings (25.0% market share).",
    "Highest rated destination is Berlin with average rating 5.0/5 from 1 reviews.",
    "Lowest rated destination is Unknown with average rating 2.0/5, suggesting improvement opportunities.",
    "Bangkok has the highest hotel diversity at 1.0 hotels per plan on average.",
    "Average payment per booking is 100.0 in currency units."
  ],
  "kpis": {
    "total_bookings": 20,
    "total_destinations": 16,
    "total_reviews": 20,
    "avg_rating": 3.5,
    "avg_payment": 100.0
  }
};
