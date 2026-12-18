/*
 * data.js - route and option content for OpenRoad AU (8 iconic Australian routes).
 * Every price is a rough estimate in Australian dollars (AUD).
 * cost = estimated price, unit = "pp" (per person) or "night" (per room, per night).
 * vibes = which crews this suits: family, couples, mates, solo.
 * kids = true when the option is a good pick for kids.
 * link = search words used for the outbound Booking.com or Viator link.
 * Free sights have cost 0 and no outbound booking link.
 */
window.TRIP_DATA = {
  "vibes": [
    {
      "id": "family",
      "label": "Family with Kids",
      "short": "Family"
    },
    {
      "id": "couples",
      "label": "Couples",
      "short": "Couples"
    },
    {
      "id": "mates",
      "label": "Mates",
      "short": "Mates"
    },
    {
      "id": "solo",
      "label": "Solo",
      "short": "Solo"
    }
  ],
  "budgets": [
    {
      "id": "budget",
      "label": "Budget",
      "party": {
        "stay": 200,
        "act": 25,
        "food": 20
      }
    },
    {
      "id": "mid",
      "label": "Mid-Range",
      "party": {
        "stay": 380,
        "act": 70,
        "food": 45
      }
    },
    {
      "id": "splurge",
      "label": "Splurge",
      "party": {
        "stay": 99999,
        "act": 99999,
        "food": 99999
      }
    }
  ],
  "partySize": {
    "family": 4,
    "couples": 2,
    "mates": 4,
    "solo": 1
  },
  "fuelPerKm": 0.16,
  "routes": [
    {
      "id": "gor",
      "name": "Great Ocean Road",
      "blurb": "Melbourne to Port Fairy and Warrnambool, past surf beaches, rainforest and the Twelve Apostles.",
      "start": "Melbourne",
      "stops": [
        {
          "id": "torquay",
          "name": "Torquay",
          "nights": 1,
          "km": 100,
          "mins": 75,
          "morning": [
            {
              "id": "tq-m1",
              "title": "Bells Beach lookout",
              "desc": "Watch the surf roll in at one of the most famous breaks in the country.",
              "cost": 0,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "family",
                "couples",
                "mates",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "tq-m2",
              "title": "Surf lesson at Torquay front beach",
              "desc": "Grab a board and a wetsuit and have a crack at standing up on your first wave.",
              "cost": 85,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "family",
                "mates",
                "solo"
              ],
              "kids": true,
              "link": "Torquay surf lesson"
            },
            {
              "id": "tq-m3",
              "title": "Australian National Surfing Museum",
              "desc": "Old boards, big-wave stories and heaps of surf history in one easy visit.",
              "cost": 15,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "family",
                "solo"
              ],
              "kids": true,
              "link": "Australian National Surfing Museum Torquay"
            }
          ],
          "afternoon": [
            {
              "id": "tq-a1",
              "title": "Surf Coast Walk to Point Addis",
              "desc": "Clifftop walking with turquoise coves and plenty of photo spots.",
              "cost": 0,
              "unit": "pp",
              "time": "2-3 hrs",
              "vibes": [
                "couples",
                "solo",
                "mates"
              ],
              "kids": true
            },
            {
              "id": "tq-a2",
              "title": "Great Ocean Road helicopter flight",
              "desc": "See the coastline from above on a short scenic flight.",
              "cost": 220,
              "unit": "pp",
              "time": "30 min",
              "vibes": [
                "couples",
                "mates"
              ],
              "kids": false,
              "link": "Great Ocean Road helicopter flight"
            },
            {
              "id": "tq-a3",
              "title": "Torquay foreshore playground and swim",
              "desc": "Easy sandy beach, rock pools and a playground right by the water.",
              "cost": 0,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "family"
              ],
              "kids": true
            }
          ],
          "food": [
            {
              "id": "tq-f1",
              "title": "Beachfront cafe breakfast",
              "desc": "Big brekkie and a flat white with the ocean out the window.",
              "cost": 25,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "tq-f2",
              "title": "Fish and chips on the sand",
              "desc": "Classic Aussie takeaway eaten with salty fingers.",
              "cost": 18,
              "unit": "pp",
              "time": "45 min",
              "vibes": [
                "family",
                "mates"
              ],
              "kids": true
            },
            {
              "id": "tq-f3",
              "title": "Local brewery tasting paddle",
              "desc": "Try a few house-brewed beers and a tasty shared plate.",
              "cost": 35,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "mates",
                "couples"
              ],
              "kids": false
            }
          ],
          "stay": [
            {
              "id": "tq-s1",
              "title": "Torquay holiday park cabin",
              "desc": "Simple cabin close to the beach, with a camp kitchen and space for the kids to run.",
              "cost": 170,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "family",
                "mates"
              ],
              "kids": true,
              "link": "Torquay holiday park"
            },
            {
              "id": "tq-s2",
              "title": "Torquay motel room",
              "desc": "Clean, comfy and handy to cafes and the surf beaches.",
              "cost": 190,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "solo",
                "mates",
                "family"
              ],
              "kids": true,
              "link": "Torquay motel"
            },
            {
              "id": "tq-s3",
              "title": "Torquay ocean-view apartment",
              "desc": "Wake up to waves from a modern apartment with a balcony.",
              "cost": 340,
              "unit": "night",
              "time": "Check in 3pm",
              "vibes": [
                "couples"
              ],
              "kids": true,
              "link": "Torquay apartment ocean view"
            }
          ],
          "coord": {
            "x": 515,
            "y": 118
          }
        },
        {
          "id": "lorne",
          "name": "Lorne",
          "nights": 2,
          "km": 45,
          "mins": 40,
          "morning": [
            {
              "id": "lo-m1",
              "title": "Erskine Falls walk",
              "desc": "Short stroll through ferns to a tall waterfall in the Otways.",
              "cost": 0,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "lo-m2",
              "title": "Teddy's Lookout",
              "desc": "A quick drive up for sweeping views over the coast and river mouth.",
              "cost": 0,
              "unit": "pp",
              "time": "45 min",
              "vibes": [
                "family",
                "couples",
                "mates",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "lo-m3",
              "title": "Sea kayak along the Lorne coast",
              "desc": "Paddle past rocky points with a guide and keep an eye out for seals.",
              "cost": 95,
              "unit": "pp",
              "time": "2.5 hrs",
              "vibes": [
                "mates",
                "couples",
                "solo"
              ],
              "kids": false,
              "link": "Lorne sea kayak tour"
            }
          ],
          "afternoon": [
            {
              "id": "lo-a1",
              "title": "Lorne pier stroll and swim",
              "desc": "Wander the pier, spot pelicans and cool off at the calm beach.",
              "cost": 0,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family",
                "couples"
              ],
              "kids": true
            },
            {
              "id": "lo-a2",
              "title": "Otway canopy zipline",
              "desc": "Zip between platforms high in the treetops.",
              "cost": 130,
              "unit": "pp",
              "time": "3 hrs",
              "vibes": [
                "family",
                "mates"
              ],
              "kids": true,
              "link": "Otway zipline tour"
            },
            {
              "id": "lo-a3",
              "title": "Qdos Arts gallery and gardens",
              "desc": "A relaxed wander through sculptures and shady gardens.",
              "cost": 10,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "couples",
                "solo"
              ],
              "kids": false
            }
          ],
          "food": [
            {
              "id": "lo-f1",
              "title": "Bakery pie stop",
              "desc": "A proper Aussie pie and a sausage roll for the road.",
              "cost": 12,
              "unit": "pp",
              "time": "30 min",
              "vibes": [
                "family",
                "mates",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "lo-f2",
              "title": "Long lunch with a view",
              "desc": "Settle in for local produce and a glass of something nice.",
              "cost": 60,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "couples"
              ],
              "kids": false
            },
            {
              "id": "lo-f3",
              "title": "Ice cream by the foreshore",
              "desc": "Pick a scoop and watch the boats bobbing in the bay.",
              "cost": 7,
              "unit": "pp",
              "time": "20 min",
              "vibes": [
                "family"
              ],
              "kids": true
            }
          ],
          "stay": [
            {
              "id": "lo-s1",
              "title": "Lorne beachfront caravan park cabin",
              "desc": "Budget-friendly cabin steps from the sand.",
              "cost": 180,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "family",
                "mates",
                "solo"
              ],
              "kids": true,
              "link": "Lorne caravan park cabin"
            },
            {
              "id": "lo-s2",
              "title": "Lorne boutique hotel",
              "desc": "Stylish rooms a short walk from the main street cafes.",
              "cost": 290,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "couples",
                "solo"
              ],
              "kids": true,
              "link": "Lorne boutique hotel"
            },
            {
              "id": "lo-s3",
              "title": "Lorne luxury spa retreat",
              "desc": "Treat-yourself suites with spa baths and ocean views.",
              "cost": 520,
              "unit": "night",
              "time": "Check in 3pm",
              "vibes": [
                "couples"
              ],
              "kids": false,
              "link": "Lorne luxury accommodation"
            }
          ],
          "coord": {
            "x": 436,
            "y": 156
          }
        },
        {
          "id": "apollo",
          "name": "Apollo Bay",
          "nights": 1,
          "km": 45,
          "mins": 45,
          "morning": [
            {
              "id": "ap-m1",
              "title": "Maits Rest rainforest walk",
              "desc": "An easy boardwalk loop under giant ferns and old beech trees.",
              "cost": 0,
              "unit": "pp",
              "time": "45 min",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "ap-m2",
              "title": "Otway Fly treetop walk",
              "desc": "Stroll along a steel walkway up in the forest canopy, then climb the spiral tower.",
              "cost": 35,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family",
                "couples",
                "mates",
                "solo"
              ],
              "kids": true,
              "link": "Otway Fly Treetop Adventures"
            },
            {
              "id": "ap-m3",
              "title": "Mariners Lookout",
              "desc": "Short steep climb for a cracking view over Apollo Bay.",
              "cost": 0,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "mates",
                "solo",
                "couples"
              ],
              "kids": false
            }
          ],
          "afternoon": [
            {
              "id": "ap-a1",
              "title": "Apollo Bay harbour and beach",
              "desc": "Watch the fishing boats, then paddle in the sheltered bay.",
              "cost": 0,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "family"
              ],
              "kids": true
            },
            {
              "id": "ap-a2",
              "title": "Cape Otway Lightstation",
              "desc": "Visit the oldest surviving lighthouse on mainland Australia.",
              "cost": 22,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "couples",
                "solo",
                "family"
              ],
              "kids": true,
              "link": "Cape Otway Lightstation"
            },
            {
              "id": "ap-a3",
              "title": "Great Ocean Road scenic flight",
              "desc": "A small-plane flight over the Otways and coastline.",
              "cost": 250,
              "unit": "pp",
              "time": "45 min",
              "vibes": [
                "couples",
                "mates"
              ],
              "kids": false,
              "link": "Apollo Bay scenic flight"
            }
          ],
          "food": [
            {
              "id": "ap-f1",
              "title": "Harbour fish and chips",
              "desc": "Fresh local catch, best eaten looking at the boats.",
              "cost": 20,
              "unit": "pp",
              "time": "45 min",
              "vibes": [
                "family",
                "mates",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "ap-f2",
              "title": "Brunch at a town cafe",
              "desc": "Good coffee and a hearty brunch to fuel the drive.",
              "cost": 26,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "couples",
                "solo",
                "family"
              ],
              "kids": true
            },
            {
              "id": "ap-f3",
              "title": "Otway gin or whisky tasting",
              "desc": "Sample small-batch spirits made in the hills.",
              "cost": 30,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "couples",
                "mates"
              ],
              "kids": false
            }
          ],
          "stay": [
            {
              "id": "ap-s1",
              "title": "Apollo Bay foreshore holiday park",
              "desc": "Cabins and sites right on the beachfront.",
              "cost": 165,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "family",
                "mates"
              ],
              "kids": true,
              "link": "Apollo Bay holiday park"
            },
            {
              "id": "ap-s2",
              "title": "Apollo Bay motel",
              "desc": "Tidy, affordable rooms close to the shops.",
              "cost": 185,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "solo",
                "mates",
                "family"
              ],
              "kids": true,
              "link": "Apollo Bay motel"
            },
            {
              "id": "ap-s3",
              "title": "Apollo Bay ocean-view lodge",
              "desc": "Spacious rooms with big views across the bay.",
              "cost": 380,
              "unit": "night",
              "time": "Check in 3pm",
              "vibes": [
                "couples"
              ],
              "kids": true,
              "link": "Apollo Bay lodge ocean view"
            }
          ],
          "coord": {
            "x": 352,
            "y": 184
          }
        },
        {
          "id": "campbell",
          "name": "Port Campbell",
          "nights": 1,
          "km": 95,
          "mins": 80,
          "morning": [
            {
              "id": "pc-m1",
              "title": "Twelve Apostles lookout",
              "desc": "The big one. Stand on the boardwalk and see the limestone stacks up close.",
              "cost": 0,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "family",
                "couples",
                "mates",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "pc-m2",
              "title": "Twelve Apostles helicopter flight",
              "desc": "Circle the Apostles and Loch Ard Gorge from the sky.",
              "cost": 195,
              "unit": "pp",
              "time": "30 min",
              "vibes": [
                "couples",
                "mates"
              ],
              "kids": true,
              "link": "Twelve Apostles helicopter flight"
            },
            {
              "id": "pc-m3",
              "title": "Loch Ard Gorge",
              "desc": "Walk down to a hidden beach framed by towering cliffs.",
              "cost": 0,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true
            }
          ],
          "afternoon": [
            {
              "id": "pc-a1",
              "title": "London Bridge and The Grotto",
              "desc": "Two quick, dramatic stops along the Shipwreck Coast.",
              "cost": 0,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family",
                "mates",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "pc-a2",
              "title": "Port Campbell beach swim",
              "desc": "A sheltered town beach that is great for a relaxed dip.",
              "cost": 0,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family"
              ],
              "kids": true
            },
            {
              "id": "pc-a3",
              "title": "Gibson Steps",
              "desc": "Head down the cliff stairs to stand on the sand below the rock stacks.",
              "cost": 0,
              "unit": "pp",
              "time": "45 min",
              "vibes": [
                "couples",
                "solo",
                "mates"
              ],
              "kids": false
            }
          ],
          "food": [
            {
              "id": "pc-f1",
              "title": "Port Campbell bakery lunch",
              "desc": "Grab a pie, a salad roll and a cold drink for a picnic.",
              "cost": 15,
              "unit": "pp",
              "time": "30 min",
              "vibes": [
                "family",
                "mates",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "pc-f2",
              "title": "Seafood dinner in town",
              "desc": "Local crayfish and fish with a relaxed coastal feel.",
              "cost": 55,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "couples"
              ],
              "kids": true
            },
            {
              "id": "pc-f3",
              "title": "Sunset drinks with a view",
              "desc": "A quiet drink as the sky turns orange over the cliffs.",
              "cost": 20,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "couples",
                "mates"
              ],
              "kids": false
            }
          ],
          "stay": [
            {
              "id": "pc-s1",
              "title": "Port Campbell holiday park",
              "desc": "Simple cabins a short walk from the beach.",
              "cost": 160,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "family",
                "mates"
              ],
              "kids": true,
              "link": "Port Campbell holiday park"
            },
            {
              "id": "pc-s2",
              "title": "Port Campbell motel",
              "desc": "Comfortable rooms in the middle of town.",
              "cost": 195,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "solo",
                "family",
                "mates"
              ],
              "kids": true,
              "link": "Port Campbell motel"
            },
            {
              "id": "pc-s3",
              "title": "Port Campbell boutique suites",
              "desc": "Peaceful suites with coastal style and breakfast hampers.",
              "cost": 360,
              "unit": "night",
              "time": "Check in 3pm",
              "vibes": [
                "couples"
              ],
              "kids": false,
              "link": "Port Campbell boutique accommodation"
            }
          ],
          "coord": {
            "x": 254,
            "y": 166
          }
        },
        {
          "id": "warnambool",
          "name": "Warrnambool",
          "nights": 1,
          "km": 70,
          "mins": 50,
          "morning": [
            {
              "id": "wb-m1",
              "title": "Flagstaff Hill Maritime Village",
              "desc": "Wander an old-time port village and hear shipwreck stories.",
              "cost": 25,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "family",
                "solo"
              ],
              "kids": true,
              "link": "Flagstaff Hill Maritime Village"
            },
            {
              "id": "wb-m2",
              "title": "Logans Beach whale lookout",
              "desc": "In winter, southern right whales come close to shore with their calves.",
              "cost": 0,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "family",
                "couples",
                "solo",
                "mates"
              ],
              "kids": true
            },
            {
              "id": "wb-m3",
              "title": "Lake Pertobe adventure playground",
              "desc": "Huge playground, mini train and open lawns for a run-around.",
              "cost": 0,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family"
              ],
              "kids": true
            }
          ],
          "afternoon": [
            {
              "id": "wb-a1",
              "title": "Warrnambool breakwater and beach",
              "desc": "Walk the long breakwater and look for seals on the rocks.",
              "cost": 0,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "wb-a2",
              "title": "Tower Hill wildlife reserve",
              "desc": "Spot emus, koalas and kangaroos inside an old volcanic crater.",
              "cost": 0,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "family",
                "solo",
                "couples"
              ],
              "kids": true
            },
            {
              "id": "wb-a3",
              "title": "Cheese and dairy tasting",
              "desc": "Sample local cheeses made in the dairy country around town.",
              "cost": 25,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "couples",
                "mates"
              ],
              "kids": true
            }
          ],
          "food": [
            {
              "id": "wb-f1",
              "title": "Cafe brunch on Liebig Street",
              "desc": "Relaxed brunch and good coffee in the main strip.",
              "cost": 24,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "solo",
                "couples",
                "family"
              ],
              "kids": true
            },
            {
              "id": "wb-f2",
              "title": "Pub meal with the crew",
              "desc": "Big serves, cold drinks and a friendly local pub vibe.",
              "cost": 30,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "mates",
                "family"
              ],
              "kids": true
            },
            {
              "id": "wb-f3",
              "title": "Waterfront dinner",
              "desc": "Fresh seafood and a glass of local wine by the water.",
              "cost": 60,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "couples"
              ],
              "kids": false
            }
          ],
          "stay": [
            {
              "id": "wb-s1",
              "title": "Warrnambool holiday park",
              "desc": "Family cabins with playgrounds and BBQ areas.",
              "cost": 155,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "family"
              ],
              "kids": true,
              "link": "Warrnambool holiday park"
            },
            {
              "id": "wb-s2",
              "title": "Warrnambool motel",
              "desc": "Affordable rooms with parking at the door.",
              "cost": 150,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "solo",
                "mates"
              ],
              "kids": true,
              "link": "Warrnambool motel"
            },
            {
              "id": "wb-s3",
              "title": "Warrnambool ocean-view apartments",
              "desc": "Apartments looking over Lady Bay, great for a longer stay.",
              "cost": 310,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "couples",
                "family"
              ],
              "kids": true,
              "link": "Warrnambool apartment ocean view"
            }
          ],
          "coord": {
            "x": 162,
            "y": 148
          }
        },
        {
          "id": "fairy",
          "name": "Port Fairy",
          "nights": 1,
          "km": 30,
          "mins": 25,
          "morning": [
            {
              "id": "pf-m1",
              "title": "Griffiths Island loop",
              "desc": "Easy walk around the island, with a lighthouse and muttonbird colony.",
              "cost": 0,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "pf-m2",
              "title": "Historic village stroll",
              "desc": "Bluestone cottages, old churches and pretty streets to wander.",
              "cost": 0,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "couples",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "pf-m3",
              "title": "Port Fairy river kayak",
              "desc": "Paddle up the Moyne River past boats and birdlife.",
              "cost": 60,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "family",
                "mates"
              ],
              "kids": true,
              "link": "Port Fairy kayak"
            }
          ],
          "afternoon": [
            {
              "id": "pf-a1",
              "title": "East Beach swim",
              "desc": "Wide sandy beach, good for swimming and sandcastles.",
              "cost": 0,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "family"
              ],
              "kids": true
            },
            {
              "id": "pf-a2",
              "title": "Battery Hill lookout",
              "desc": "Old cannons and views across the bay.",
              "cost": 0,
              "unit": "pp",
              "time": "45 min",
              "vibes": [
                "solo",
                "mates",
                "couples"
              ],
              "kids": true
            },
            {
              "id": "pf-a3",
              "title": "Gallery and gift shop wander",
              "desc": "Browse local art, books and handmade goodies.",
              "cost": 0,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "couples",
                "solo"
              ],
              "kids": false
            }
          ],
          "food": [
            {
              "id": "pf-f1",
              "title": "Famous local ice cream",
              "desc": "A must-stop for a cone while wandering the main street.",
              "cost": 7,
              "unit": "pp",
              "time": "20 min",
              "vibes": [
                "family"
              ],
              "kids": true
            },
            {
              "id": "pf-f2",
              "title": "Long lunch at a village bistro",
              "desc": "Seasonal dishes and local wines in a cosy setting.",
              "cost": 65,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "couples"
              ],
              "kids": false
            },
            {
              "id": "pf-f3",
              "title": "Bakery breakfast",
              "desc": "Fresh pastries and coffee to start the day.",
              "cost": 16,
              "unit": "pp",
              "time": "45 min",
              "vibes": [
                "solo",
                "family",
                "mates"
              ],
              "kids": true
            }
          ],
          "stay": [
            {
              "id": "pf-s1",
              "title": "Port Fairy holiday park",
              "desc": "Relaxed cabins near the river and beaches.",
              "cost": 160,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "family",
                "mates"
              ],
              "kids": true,
              "link": "Port Fairy holiday park"
            },
            {
              "id": "pf-s2",
              "title": "Port Fairy cottage stay",
              "desc": "Charming cottage with a garden, perfect for a slow weekend.",
              "cost": 260,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "couples",
                "family"
              ],
              "kids": true,
              "link": "Port Fairy cottage"
            },
            {
              "id": "pf-s3",
              "title": "Port Fairy heritage boutique hotel",
              "desc": "Beautifully restored rooms with breakfast included.",
              "cost": 390,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "couples"
              ],
              "kids": false,
              "link": "Port Fairy boutique hotel"
            }
          ],
          "coord": {
            "x": 78,
            "y": 158
          }
        }
      ],
      "region": "VIC",
      "theme": "ocean",
      "map": {
        "landPath": "M0,0 L640,0 L640,125 L595,120 L565,92 L540,108 L480,145 L415,172 L345,192 L260,178 L175,160 L95,168 L0,150 Z",
        "waterLabel": {
          "text": "Bass Strait",
          "x": 355,
          "y": 236
        },
        "startCoord": {
          "x": 568,
          "y": 58
        }
      }
    },
    {
      "id": "sydbyron",
      "name": "Sydney to Byron Bay",
      "blurb": "Pacific Coast run via the Hunter Valley, Port Stephens, Port Macquarie and Coffs Harbour.",
      "start": "Sydney",
      "stops": [
        {
          "id": "hunter",
          "name": "Hunter Valley",
          "nights": 1,
          "km": 160,
          "mins": 130,
          "morning": [
            {
              "id": "hv-m1",
              "title": "Hot air balloon over the vineyards",
              "desc": "Float above the vines at sunrise, then enjoy a celebration breakfast.",
              "cost": 380,
              "unit": "pp",
              "time": "3 hrs",
              "vibes": [
                "couples"
              ],
              "kids": false,
              "link": "Hunter Valley hot air balloon"
            },
            {
              "id": "hv-m2",
              "title": "Hunter Valley gardens",
              "desc": "Stroll through huge themed gardens, lovely for photos.",
              "cost": 35,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true,
              "link": "Hunter Valley Gardens"
            },
            {
              "id": "hv-m3",
              "title": "Vineyard bike ride",
              "desc": "Cruise quiet country roads between cellar doors.",
              "cost": 45,
              "unit": "pp",
              "time": "2.5 hrs",
              "vibes": [
                "mates",
                "solo",
                "couples"
              ],
              "kids": false,
              "link": "Hunter Valley bike tour"
            }
          ],
          "afternoon": [
            {
              "id": "hv-a1",
              "title": "Cellar door wine tasting",
              "desc": "Taste a few local drops and chat with the winemakers.",
              "cost": 20,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "couples",
                "mates"
              ],
              "kids": false
            },
            {
              "id": "hv-a2",
              "title": "Chocolate and cheese tasting",
              "desc": "Sweet and savoury samples the whole crew will enjoy.",
              "cost": 15,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "family",
                "mates"
              ],
              "kids": true
            },
            {
              "id": "hv-a3",
              "title": "Hunter Valley farm visit",
              "desc": "Meet friendly farm animals and feed the goats.",
              "cost": 20,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family"
              ],
              "kids": true
            }
          ],
          "food": [
            {
              "id": "hv-f1",
              "title": "Vineyard long lunch",
              "desc": "Slow lunch with matched wines and valley views.",
              "cost": 90,
              "unit": "pp",
              "time": "2.5 hrs",
              "vibes": [
                "couples"
              ],
              "kids": false
            },
            {
              "id": "hv-f2",
              "title": "Bakery breakfast pie",
              "desc": "Quick, tasty and easy on the wallet.",
              "cost": 13,
              "unit": "pp",
              "time": "30 min",
              "vibes": [
                "family",
                "mates",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "hv-f3",
              "title": "Brewery lunch with mates",
              "desc": "Craft beers and hearty pub food.",
              "cost": 35,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "mates"
              ],
              "kids": true
            }
          ],
          "stay": [
            {
              "id": "hv-s1",
              "title": "Hunter Valley motel",
              "desc": "Simple, comfy rooms close to the vineyards.",
              "cost": 160,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "solo",
                "mates"
              ],
              "kids": true,
              "link": "Hunter Valley motel"
            },
            {
              "id": "hv-s2",
              "title": "Hunter Valley holiday park cabin",
              "desc": "Family cabins with pools and open space.",
              "cost": 190,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "family"
              ],
              "kids": true,
              "link": "Hunter Valley holiday park"
            },
            {
              "id": "hv-s3",
              "title": "Hunter Valley vineyard resort",
              "desc": "Elegant rooms among the vines with a day spa.",
              "cost": 480,
              "unit": "night",
              "time": "Check in 3pm",
              "vibes": [
                "couples"
              ],
              "kids": false,
              "link": "Hunter Valley resort"
            }
          ],
          "coord": {
            "x": 186,
            "y": 160
          }
        },
        {
          "id": "stephens",
          "name": "Port Stephens",
          "nights": 2,
          "km": 90,
          "mins": 70,
          "morning": [
            {
              "id": "ps-m1",
              "title": "Dolphin and whale watching cruise",
              "desc": "Spot dolphins year-round and whales in season.",
              "cost": 55,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "family",
                "couples",
                "solo",
                "mates"
              ],
              "kids": true,
              "link": "Port Stephens dolphin cruise"
            },
            {
              "id": "ps-m2",
              "title": "Stockton sand dune 4WD and sandboarding",
              "desc": "Rip across the giant dunes and slide down on a board.",
              "cost": 50,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family",
                "mates"
              ],
              "kids": true,
              "link": "Port Stephens sandboarding"
            },
            {
              "id": "ps-m3",
              "title": "Tomaree Head summit walk",
              "desc": "Steep climb with one of the best views on the coast.",
              "cost": 0,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "solo",
                "mates",
                "couples"
              ],
              "kids": false
            }
          ],
          "afternoon": [
            {
              "id": "ps-a1",
              "title": "Nelson Bay beach swim",
              "desc": "Calm, clear water that is great for little swimmers.",
              "cost": 0,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "family"
              ],
              "kids": true
            },
            {
              "id": "ps-a2",
              "title": "Irukandji shark and ray aquarium",
              "desc": "Walk through an underwater tunnel and meet sharks and rays.",
              "cost": 40,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "family"
              ],
              "kids": true,
              "link": "Irukandji Shark and Ray Encounters"
            },
            {
              "id": "ps-a3",
              "title": "Sunset kayak with dolphins",
              "desc": "Paddle the bay as the sun goes down.",
              "cost": 80,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "couples",
                "solo"
              ],
              "kids": false,
              "link": "Port Stephens kayak tour"
            }
          ],
          "food": [
            {
              "id": "ps-f1",
              "title": "Fish and chips at the marina",
              "desc": "Fresh fish by the water with pelicans for company.",
              "cost": 20,
              "unit": "pp",
              "time": "45 min",
              "vibes": [
                "family",
                "mates",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "ps-f2",
              "title": "Waterfront brunch",
              "desc": "Coffee and brunch overlooking the boats.",
              "cost": 27,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "couples",
                "solo",
                "family"
              ],
              "kids": true
            },
            {
              "id": "ps-f3",
              "title": "Seafood dinner with bay views",
              "desc": "Local oysters and fish as the sun sets.",
              "cost": 65,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "couples"
              ],
              "kids": true
            }
          ],
          "stay": [
            {
              "id": "ps-s1",
              "title": "Port Stephens holiday park",
              "desc": "Cabins with pools, jumping pillows and beach access.",
              "cost": 185,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "family"
              ],
              "kids": true,
              "link": "Port Stephens holiday park"
            },
            {
              "id": "ps-s2",
              "title": "Nelson Bay motel",
              "desc": "Affordable rooms close to the marina.",
              "cost": 165,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "solo",
                "mates"
              ],
              "kids": true,
              "link": "Nelson Bay motel"
            },
            {
              "id": "ps-s3",
              "title": "Nelson Bay waterfront resort",
              "desc": "Resort rooms with pools and bay views.",
              "cost": 370,
              "unit": "night",
              "time": "Check in 3pm",
              "vibes": [
                "couples",
                "family"
              ],
              "kids": true,
              "link": "Nelson Bay resort"
            }
          ],
          "coord": {
            "x": 274,
            "y": 182
          }
        },
        {
          "id": "macquarie",
          "name": "Port Macquarie",
          "nights": 1,
          "km": 190,
          "mins": 140,
          "morning": [
            {
              "id": "pm-m1",
              "title": "Koala Hospital visit",
              "desc": "Meet rescued koalas and learn how they are cared for.",
              "cost": 0,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "family",
                "solo",
                "couples"
              ],
              "kids": true
            },
            {
              "id": "pm-m2",
              "title": "Coastal walk to Tacking Point Lighthouse",
              "desc": "Easy clifftop walk with beaches and rock platforms below.",
              "cost": 0,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "couples",
                "solo",
                "family"
              ],
              "kids": true
            },
            {
              "id": "pm-m3",
              "title": "Sea cave kayak trip",
              "desc": "Paddle into sea caves and look for turtles.",
              "cost": 90,
              "unit": "pp",
              "time": "3 hrs",
              "vibes": [
                "mates",
                "solo"
              ],
              "kids": false,
              "link": "Port Macquarie kayak tour"
            }
          ],
          "afternoon": [
            {
              "id": "pm-a1",
              "title": "Billabong Zoo koala encounter",
              "desc": "Get up close with koalas and Aussie animals.",
              "cost": 40,
              "unit": "pp",
              "time": "2.5 hrs",
              "vibes": [
                "family"
              ],
              "kids": true,
              "link": "Billabong Zoo Port Macquarie"
            },
            {
              "id": "pm-a2",
              "title": "Town Beach swim and surf",
              "desc": "Popular beach right near the centre of town.",
              "cost": 0,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "family",
                "mates"
              ],
              "kids": true
            },
            {
              "id": "pm-a3",
              "title": "Camel ride on Lighthouse Beach",
              "desc": "A fun beach ride on the back of a camel.",
              "cost": 45,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "family",
                "couples",
                "mates"
              ],
              "kids": true,
              "link": "Port Macquarie camel ride"
            }
          ],
          "food": [
            {
              "id": "pm-f1",
              "title": "Cafe breakfast near the breakwall",
              "desc": "Start with a good coffee and a big breakfast.",
              "cost": 24,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "solo",
                "couples",
                "family"
              ],
              "kids": true
            },
            {
              "id": "pm-f2",
              "title": "Breakwall picnic",
              "desc": "Grab takeaway and check out the painted rocks along the breakwall.",
              "cost": 16,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "family",
                "mates"
              ],
              "kids": true
            },
            {
              "id": "pm-f3",
              "title": "Sunset dinner on the water",
              "desc": "Relaxed dinner with river views.",
              "cost": 60,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "couples"
              ],
              "kids": true
            }
          ],
          "stay": [
            {
              "id": "pm-s1",
              "title": "Port Macquarie holiday park",
              "desc": "Beachside cabins with family facilities.",
              "cost": 170,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "family"
              ],
              "kids": true,
              "link": "Port Macquarie holiday park"
            },
            {
              "id": "pm-s2",
              "title": "Port Macquarie motel",
              "desc": "Budget-friendly rooms near the beach.",
              "cost": 150,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "solo",
                "mates"
              ],
              "kids": true,
              "link": "Port Macquarie motel"
            },
            {
              "id": "pm-s3",
              "title": "Port Macquarie beachfront apartments",
              "desc": "Apartments with ocean views and a pool.",
              "cost": 320,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "couples",
                "family"
              ],
              "kids": true,
              "link": "Port Macquarie apartment beachfront"
            }
          ],
          "coord": {
            "x": 368,
            "y": 146
          }
        },
        {
          "id": "coffs",
          "name": "Coffs Harbour",
          "nights": 1,
          "km": 150,
          "mins": 110,
          "morning": [
            {
              "id": "ch-m1",
              "title": "Muttonbird Island walk",
              "desc": "Short walk to the island with views back over the harbour.",
              "cost": 0,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "ch-m2",
              "title": "Big Banana fun park",
              "desc": "Toboggan ride, ice skating and a giant banana for photos.",
              "cost": 35,
              "unit": "pp",
              "time": "2.5 hrs",
              "vibes": [
                "family"
              ],
              "kids": true,
              "link": "Big Banana Fun Park"
            },
            {
              "id": "ch-m3",
              "title": "Forest sky pier and treetop walk",
              "desc": "Walk through the treetops in a forest reserve.",
              "cost": 25,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family",
                "solo",
                "couples"
              ],
              "kids": true,
              "link": "Forest Sky Pier Coffs Harbour"
            }
          ],
          "afternoon": [
            {
              "id": "ch-a1",
              "title": "Jetty beach swim",
              "desc": "Gentle beach near the historic jetty.",
              "cost": 0,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "family"
              ],
              "kids": true
            },
            {
              "id": "ch-a2",
              "title": "Dolphin kayak tour",
              "desc": "Paddle out to the islands and spot dolphins and turtles.",
              "cost": 85,
              "unit": "pp",
              "time": "2.5 hrs",
              "vibes": [
                "mates",
                "couples",
                "solo"
              ],
              "kids": false,
              "link": "Coffs Harbour dolphin kayak"
            },
            {
              "id": "ch-a3",
              "title": "North Coast Regional Botanic Garden",
              "desc": "Peaceful gardens with rainforest walks.",
              "cost": 0,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "solo",
                "couples"
              ],
              "kids": true
            }
          ],
          "food": [
            {
              "id": "ch-f1",
              "title": "Jetty cafe brunch",
              "desc": "Brunch by the water with ocean views.",
              "cost": 25,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "couples",
                "solo",
                "family"
              ],
              "kids": true
            },
            {
              "id": "ch-f2",
              "title": "Burger and shake stop",
              "desc": "Casual feed that keeps everyone happy.",
              "cost": 20,
              "unit": "pp",
              "time": "45 min",
              "vibes": [
                "family",
                "mates"
              ],
              "kids": true
            },
            {
              "id": "ch-f3",
              "title": "Harbourside dinner",
              "desc": "Fresh seafood with a relaxed evening vibe.",
              "cost": 58,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "couples",
                "mates"
              ],
              "kids": true
            }
          ],
          "stay": [
            {
              "id": "ch-s1",
              "title": "Coffs Harbour holiday park",
              "desc": "Cabins near the beach with pools and playgrounds.",
              "cost": 165,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "family"
              ],
              "kids": true,
              "link": "Coffs Harbour holiday park"
            },
            {
              "id": "ch-s2",
              "title": "Coffs Harbour motel",
              "desc": "Clean, affordable rooms close to town.",
              "cost": 140,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "solo",
                "mates"
              ],
              "kids": true,
              "link": "Coffs Harbour motel"
            },
            {
              "id": "ch-s3",
              "title": "Coffs Harbour beach resort",
              "desc": "Resort stay with pools and direct beach access.",
              "cost": 330,
              "unit": "night",
              "time": "Check in 3pm",
              "vibes": [
                "couples",
                "family"
              ],
              "kids": true,
              "link": "Coffs Harbour resort"
            }
          ],
          "coord": {
            "x": 454,
            "y": 100
          }
        },
        {
          "id": "byron",
          "name": "Byron Bay",
          "nights": 2,
          "km": 220,
          "mins": 160,
          "morning": [
            {
              "id": "bb-m1",
              "title": "Cape Byron Lighthouse walk",
              "desc": "Walk to the most easterly point of mainland Australia.",
              "cost": 0,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family",
                "couples",
                "solo",
                "mates"
              ],
              "kids": true
            },
            {
              "id": "bb-m2",
              "title": "Learn to surf lesson",
              "desc": "Friendly instructors help you catch your first wave.",
              "cost": 80,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "family",
                "mates",
                "solo"
              ],
              "kids": true,
              "link": "Byron Bay surf lesson"
            },
            {
              "id": "bb-m3",
              "title": "Sunrise kayak with dolphins",
              "desc": "Paddle out early and share the water with dolphins.",
              "cost": 95,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "couples",
                "solo",
                "mates"
              ],
              "kids": false,
              "link": "Byron Bay kayak dolphins"
            }
          ],
          "afternoon": [
            {
              "id": "bb-a1",
              "title": "Main Beach swim",
              "desc": "Laid-back beach right by town.",
              "cost": 0,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "family",
                "mates"
              ],
              "kids": true
            },
            {
              "id": "bb-a2",
              "title": "Byron Bay hinterland tour",
              "desc": "Visit waterfalls, lookouts and villages in the hills.",
              "cost": 120,
              "unit": "pp",
              "time": "6 hrs",
              "vibes": [
                "couples",
                "solo"
              ],
              "kids": true,
              "link": "Byron Bay hinterland tour"
            },
            {
              "id": "bb-a3",
              "title": "Markets and boutique shopping",
              "desc": "Browse handmade goods, clothes and local art.",
              "cost": 0,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "couples",
                "solo",
                "family"
              ],
              "kids": true
            }
          ],
          "food": [
            {
              "id": "bb-f1",
              "title": "Acai bowl and coffee",
              "desc": "Healthy brekkie with a Byron twist.",
              "cost": 22,
              "unit": "pp",
              "time": "45 min",
              "vibes": [
                "solo",
                "couples",
                "mates"
              ],
              "kids": true
            },
            {
              "id": "bb-f2",
              "title": "Beach picnic with bakery treats",
              "desc": "Grab pastries and eat on the sand.",
              "cost": 15,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "family"
              ],
              "kids": true
            },
            {
              "id": "bb-f3",
              "title": "Dinner and live music",
              "desc": "Share plates and tunes in a buzzing venue.",
              "cost": 60,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "mates",
                "couples"
              ],
              "kids": false
            }
          ],
          "stay": [
            {
              "id": "bb-s1",
              "title": "Byron Bay holiday park",
              "desc": "Cabins close to the beach, good value for families.",
              "cost": 220,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "family",
                "mates"
              ],
              "kids": true,
              "link": "Byron Bay holiday park"
            },
            {
              "id": "bb-s2",
              "title": "Byron Bay hostel private room",
              "desc": "Budget room with a social vibe.",
              "cost": 130,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "solo",
                "mates"
              ],
              "kids": false,
              "link": "Byron Bay hostel private room"
            },
            {
              "id": "bb-s3",
              "title": "Byron Bay boutique resort",
              "desc": "Lush resort with pools and a spa.",
              "cost": 550,
              "unit": "night",
              "time": "Check in 3pm",
              "vibes": [
                "couples"
              ],
              "kids": true,
              "link": "Byron Bay boutique resort"
            }
          ],
          "coord": {
            "x": 540,
            "y": 46
          }
        }
      ],
      "region": "NSW",
      "theme": "pacific",
      "map": {
        "landPath": "M0,0 L560,0 L555,48 L515,78 L465,112 L405,148 L335,178 L250,210 L170,242 L130,260 L0,260 Z",
        "waterLabel": {
          "text": "Tasman Sea",
          "x": 505,
          "y": 215
        },
        "startCoord": {
          "x": 118,
          "y": 222
        }
      }
    },
    {
      "id": "brisnoosa",
      "name": "Brisbane to Noosa",
      "blurb": "Sunshine Coast escape through the Glass House Mountains, Maleny and Montville, Mooloolaba and Noosa.",
      "start": "Brisbane",
      "stops": [
        {
          "id": "glasshouse",
          "name": "Glass House Mountains",
          "nights": 1,
          "km": 70,
          "mins": 55,
          "morning": [
            {
              "id": "gh-m1",
              "title": "Glass House Mountains lookout",
              "desc": "See the ancient volcanic peaks rising from the plain.",
              "cost": 0,
              "unit": "pp",
              "time": "45 min",
              "vibes": [
                "family",
                "couples",
                "solo",
                "mates"
              ],
              "kids": true
            },
            {
              "id": "gh-m2",
              "title": "Mount Ngungun summit walk",
              "desc": "Short, rewarding climb with views over the range.",
              "cost": 0,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "mates",
                "solo",
                "couples"
              ],
              "kids": false
            },
            {
              "id": "gh-m3",
              "title": "Farmers market morning",
              "desc": "Fresh fruit, local honey and handmade treats.",
              "cost": 15,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true
            }
          ],
          "afternoon": [
            {
              "id": "gh-a1",
              "title": "Pineapple farm tour",
              "desc": "Ride a mini train through the fields and taste fresh pineapple.",
              "cost": 30,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family"
              ],
              "kids": true,
              "link": "Sunshine Coast pineapple farm tour"
            },
            {
              "id": "gh-a2",
              "title": "Mary Cairncross rainforest walk",
              "desc": "Easy rainforest trails and a lookout over the mountains.",
              "cost": 0,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "gh-a3",
              "title": "Guided rock climb",
              "desc": "Try climbing with a guide on volcanic rock.",
              "cost": 140,
              "unit": "pp",
              "time": "3 hrs",
              "vibes": [
                "mates",
                "solo"
              ],
              "kids": false,
              "link": "Glass House Mountains rock climbing"
            }
          ],
          "food": [
            {
              "id": "gh-f1",
              "title": "Country cafe breakfast",
              "desc": "Hearty brekkie and friendly service.",
              "cost": 23,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "family",
                "solo",
                "couples"
              ],
              "kids": true
            },
            {
              "id": "gh-f2",
              "title": "Mountain view lunch",
              "desc": "Lunch on a deck looking at the peaks.",
              "cost": 40,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "couples"
              ],
              "kids": true
            },
            {
              "id": "gh-f3",
              "title": "Local brewery stop",
              "desc": "Tasting paddle and wood-fired pizza.",
              "cost": 35,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "mates"
              ],
              "kids": true
            }
          ],
          "stay": [
            {
              "id": "gh-s1",
              "title": "Glass House Mountains cabin",
              "desc": "Cosy cabin surrounded by bush.",
              "cost": 180,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "family",
                "solo"
              ],
              "kids": true,
              "link": "Glass House Mountains cabin"
            },
            {
              "id": "gh-s2",
              "title": "Hinterland motel",
              "desc": "Simple rooms, easy drive to the lookouts.",
              "cost": 150,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "mates",
                "solo"
              ],
              "kids": true,
              "link": "Beerwah motel"
            },
            {
              "id": "gh-s3",
              "title": "Hinterland eco retreat",
              "desc": "Peaceful retreat with mountain views.",
              "cost": 360,
              "unit": "night",
              "time": "Check in 3pm",
              "vibes": [
                "couples"
              ],
              "kids": false,
              "link": "Glass House Mountains retreat"
            }
          ],
          "coord": {
            "x": 262,
            "y": 175
          }
        },
        {
          "id": "maleny",
          "name": "Maleny and Montville",
          "nights": 1,
          "km": 25,
          "mins": 30,
          "morning": [
            {
              "id": "ml-m1",
              "title": "Maleny Botanic Gardens",
              "desc": "Rolling gardens with lake views and birdlife.",
              "cost": 20,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "couples",
                "family",
                "solo"
              ],
              "kids": true,
              "link": "Maleny Botanic Gardens"
            },
            {
              "id": "ml-m2",
              "title": "Montville village stroll",
              "desc": "Wander cute shops, galleries and sweet treats.",
              "cost": 0,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "couples",
                "solo",
                "family"
              ],
              "kids": true
            },
            {
              "id": "ml-m3",
              "title": "Kondalilla Falls walk",
              "desc": "Rainforest walk to a waterfall and swimming hole.",
              "cost": 0,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "mates",
                "family",
                "solo"
              ],
              "kids": true
            }
          ],
          "afternoon": [
            {
              "id": "ml-a1",
              "title": "Cheese factory tasting",
              "desc": "Watch cheese being made and try a few samples.",
              "cost": 10,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "family",
                "couples"
              ],
              "kids": true
            },
            {
              "id": "ml-a2",
              "title": "Mary Cairncross scenic reserve",
              "desc": "Picnic lawns and lookouts over the Glass House Mountains.",
              "cost": 0,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "family",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "ml-a3",
              "title": "Hinterland wine and cider tasting",
              "desc": "Sample local wines and ciders in the hills.",
              "cost": 25,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "couples",
                "mates"
              ],
              "kids": false
            }
          ],
          "food": [
            {
              "id": "ml-f1",
              "title": "Montville fudge and coffee",
              "desc": "Pick a flavour of handmade fudge with your coffee.",
              "cost": 12,
              "unit": "pp",
              "time": "30 min",
              "vibes": [
                "family",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "ml-f2",
              "title": "Hinterland cafe brunch",
              "desc": "Brunch with sweeping valley views.",
              "cost": 28,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "couples",
                "solo",
                "family"
              ],
              "kids": true
            },
            {
              "id": "ml-f3",
              "title": "Pub lunch with a view",
              "desc": "Classic pub feed overlooking the ranges.",
              "cost": 30,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "mates",
                "family"
              ],
              "kids": true
            }
          ],
          "stay": [
            {
              "id": "ml-s1",
              "title": "Maleny holiday park cabin",
              "desc": "Budget cabin in leafy surrounds.",
              "cost": 150,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "family",
                "mates"
              ],
              "kids": true,
              "link": "Maleny holiday park"
            },
            {
              "id": "ml-s2",
              "title": "Montville bed and breakfast",
              "desc": "Charming B&B with breakfast included.",
              "cost": 240,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "couples",
                "solo"
              ],
              "kids": false,
              "link": "Montville bed and breakfast"
            },
            {
              "id": "ml-s3",
              "title": "Montville luxury cottage",
              "desc": "Private cottage with fireplace and valley views.",
              "cost": 420,
              "unit": "night",
              "time": "Check in 3pm",
              "vibes": [
                "couples"
              ],
              "kids": false,
              "link": "Montville luxury accommodation"
            }
          ],
          "coord": {
            "x": 325,
            "y": 114
          }
        },
        {
          "id": "mooloolaba",
          "name": "Mooloolaba",
          "nights": 2,
          "km": 35,
          "mins": 35,
          "morning": [
            {
              "id": "mo-m1",
              "title": "Mooloolaba Beach swim",
              "desc": "Patrolled beach with calm water and golden sand.",
              "cost": 0,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "family",
                "mates",
                "couples",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "mo-m2",
              "title": "SEA LIFE aquarium",
              "desc": "See sharks, turtles and penguins up close.",
              "cost": 45,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "family"
              ],
              "kids": true,
              "link": "SEA LIFE Sunshine Coast"
            },
            {
              "id": "mo-m3",
              "title": "Coastal walk to Point Cartwright",
              "desc": "Seaside path with lighthouse views.",
              "cost": 0,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "solo",
                "couples"
              ],
              "kids": true
            }
          ],
          "afternoon": [
            {
              "id": "mo-a1",
              "title": "Whale watching cruise",
              "desc": "See humpback whales from June to October.",
              "cost": 95,
              "unit": "pp",
              "time": "3 hrs",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true,
              "link": "Mooloolaba whale watching"
            },
            {
              "id": "mo-a2",
              "title": "Jet ski hire",
              "desc": "Zip around the river and ocean with a guide.",
              "cost": 120,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "mates",
                "couples"
              ],
              "kids": false,
              "link": "Mooloolaba jet ski"
            },
            {
              "id": "mo-a3",
              "title": "Esplanade playground and mini golf",
              "desc": "Easy fun for the kids right by the beach.",
              "cost": 15,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family"
              ],
              "kids": true
            }
          ],
          "food": [
            {
              "id": "mo-f1",
              "title": "Esplanade cafe breakfast",
              "desc": "Coffee and brekkie across from the sand.",
              "cost": 25,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "solo",
                "couples",
                "family"
              ],
              "kids": true
            },
            {
              "id": "mo-f2",
              "title": "Fish and chips at the wharf",
              "desc": "Fresh seafood straight off the boats.",
              "cost": 22,
              "unit": "pp",
              "time": "45 min",
              "vibes": [
                "family",
                "mates"
              ],
              "kids": true
            },
            {
              "id": "mo-f3",
              "title": "Seafood dinner by the marina",
              "desc": "Prawns, fish and a glass of wine.",
              "cost": 65,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "couples"
              ],
              "kids": true
            }
          ],
          "stay": [
            {
              "id": "mo-s1",
              "title": "Mooloolaba holiday park",
              "desc": "Cabins near the beach with family facilities.",
              "cost": 190,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "family"
              ],
              "kids": true,
              "link": "Mooloolaba holiday park"
            },
            {
              "id": "mo-s2",
              "title": "Mooloolaba motel",
              "desc": "Affordable rooms a short walk to the beach.",
              "cost": 170,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "solo",
                "mates"
              ],
              "kids": true,
              "link": "Mooloolaba motel"
            },
            {
              "id": "mo-s3",
              "title": "Mooloolaba beachfront resort",
              "desc": "Resort apartments with ocean views and pools.",
              "cost": 390,
              "unit": "night",
              "time": "Check in 3pm",
              "vibes": [
                "couples",
                "family"
              ],
              "kids": true,
              "link": "Mooloolaba resort"
            }
          ],
          "coord": {
            "x": 456,
            "y": 122
          }
        },
        {
          "id": "noosa",
          "name": "Noosa",
          "nights": 2,
          "km": 30,
          "mins": 30,
          "morning": [
            {
              "id": "no-m1",
              "title": "Noosa National Park coastal walk",
              "desc": "Walk to fairy pools and look for koalas in the trees.",
              "cost": 0,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "family",
                "couples",
                "solo",
                "mates"
              ],
              "kids": true
            },
            {
              "id": "no-m2",
              "title": "Noosa Everglades kayak tour",
              "desc": "Paddle calm waters through one of only two everglade systems on earth.",
              "cost": 110,
              "unit": "pp",
              "time": "4 hrs",
              "vibes": [
                "couples",
                "solo",
                "mates"
              ],
              "kids": false,
              "link": "Noosa Everglades kayak tour"
            },
            {
              "id": "no-m3",
              "title": "Stand-up paddle on the Noosa River",
              "desc": "Gentle paddle, great for beginners and kids.",
              "cost": 60,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family",
                "mates"
              ],
              "kids": true,
              "link": "Noosa stand up paddle"
            }
          ],
          "afternoon": [
            {
              "id": "no-a1",
              "title": "Noosa River beach swim",
              "desc": "Calm water that is perfect for little kids.",
              "cost": 0,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "family"
              ],
              "kids": true
            },
            {
              "id": "no-a2",
              "title": "Hastings Street shopping",
              "desc": "Browse boutiques and galleries.",
              "cost": 0,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "couples",
                "solo"
              ],
              "kids": false
            },
            {
              "id": "no-a3",
              "title": "Surf lesson at Noosa Main Beach",
              "desc": "Learn to surf on gentle beginner waves.",
              "cost": 85,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "mates",
                "family",
                "solo"
              ],
              "kids": true,
              "link": "Noosa surf lesson"
            }
          ],
          "food": [
            {
              "id": "no-f1",
              "title": "Hastings Street brunch",
              "desc": "Trendy brunch and excellent coffee.",
              "cost": 28,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "couples",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "no-f2",
              "title": "Gelato by the river",
              "desc": "A sweet treat after a swim.",
              "cost": 8,
              "unit": "pp",
              "time": "20 min",
              "vibes": [
                "family"
              ],
              "kids": true
            },
            {
              "id": "no-f3",
              "title": "Beachfront dinner",
              "desc": "Fine dining with sand between your toes nearby.",
              "cost": 95,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "couples"
              ],
              "kids": false
            }
          ],
          "stay": [
            {
              "id": "no-s1",
              "title": "Noosa holiday park",
              "desc": "Cabins near the river and beaches.",
              "cost": 200,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "family",
                "mates"
              ],
              "kids": true,
              "link": "Noosa holiday park"
            },
            {
              "id": "no-s2",
              "title": "Noosa budget motel",
              "desc": "Simple rooms close to Hastings Street.",
              "cost": 175,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "solo",
                "mates"
              ],
              "kids": true,
              "link": "Noosa motel"
            },
            {
              "id": "no-s3",
              "title": "Noosa beachfront resort",
              "desc": "Stylish resort right on the sand.",
              "cost": 520,
              "unit": "night",
              "time": "Check in 3pm",
              "vibes": [
                "couples"
              ],
              "kids": true,
              "link": "Noosa resort beachfront"
            }
          ],
          "coord": {
            "x": 496,
            "y": 54
          }
        }
      ],
      "region": "QLD",
      "theme": "sunshine",
      "map": {
        "landPath": "M0,0 L535,0 L515,52 L495,95 L480,145 L465,190 L445,235 L420,260 L0,260 Z",
        "waterLabel": {
          "text": "Coral Sea",
          "x": 562,
          "y": 185
        },
        "startCoord": {
          "x": 376,
          "y": 226
        }
      }
    },
    {
      "id": "adelki",
      "name": "Adelaide, Barossa and Kangaroo Island",
      "blurb": "Adelaide Hills, Barossa Valley, Fleurieu Peninsula and Kangaroo Island wildlife.",
      "start": "Adelaide",
      "stops": [
        {
          "id": "hills",
          "name": "Adelaide Hills",
          "nights": 1,
          "km": 20,
          "mins": 30,
          "morning": [
            {
              "id": "ah-m1",
              "title": "Mount Lofty summit lookout",
              "desc": "See Adelaide and the coast from the top of the hills.",
              "cost": 0,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "family",
                "couples",
                "solo",
                "mates"
              ],
              "kids": true
            },
            {
              "id": "ah-m2",
              "title": "Cleland Wildlife Park",
              "desc": "Pat a koala and feed kangaroos.",
              "cost": 35,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "family"
              ],
              "kids": true,
              "link": "Cleland Wildlife Park"
            },
            {
              "id": "ah-m3",
              "title": "Mount Lofty Botanic Garden walk",
              "desc": "Peaceful gardens with lakes and forest trails.",
              "cost": 0,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "couples",
                "solo"
              ],
              "kids": true
            }
          ],
          "afternoon": [
            {
              "id": "ah-a1",
              "title": "Hahndorf village wander",
              "desc": "German-style village with bakeries, shops and old buildings.",
              "cost": 0,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "ah-a2",
              "title": "Hills cider tasting",
              "desc": "Try crisp local ciders in a relaxed setting.",
              "cost": 20,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "mates",
                "couples"
              ],
              "kids": false
            },
            {
              "id": "ah-a3",
              "title": "SteamRanger heritage train",
              "desc": "Ride a heritage train through the hills (runs on selected days).",
              "cost": 50,
              "unit": "pp",
              "time": "3 hrs",
              "vibes": [
                "family"
              ],
              "kids": true,
              "link": "SteamRanger heritage railway"
            }
          ],
          "food": [
            {
              "id": "ah-f1",
              "title": "Hahndorf bakery strudel",
              "desc": "Fresh apple strudel and coffee.",
              "cost": 12,
              "unit": "pp",
              "time": "30 min",
              "vibes": [
                "family",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "ah-f2",
              "title": "Hills winery lunch",
              "desc": "Long lunch with cool-climate wines.",
              "cost": 70,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "couples"
              ],
              "kids": false
            },
            {
              "id": "ah-f3",
              "title": "German pub feast",
              "desc": "Big plates of schnitzel and sausages.",
              "cost": 35,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "mates",
                "family"
              ],
              "kids": true
            }
          ],
          "stay": [
            {
              "id": "ah-s1",
              "title": "Adelaide Hills motel",
              "desc": "Affordable rooms close to Hahndorf.",
              "cost": 150,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "solo",
                "mates"
              ],
              "kids": true,
              "link": "Hahndorf motel"
            },
            {
              "id": "ah-s2",
              "title": "Adelaide Hills family cabin",
              "desc": "Cabin with space for the kids to play.",
              "cost": 190,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "family"
              ],
              "kids": true,
              "link": "Adelaide Hills cabin"
            },
            {
              "id": "ah-s3",
              "title": "Adelaide Hills boutique retreat",
              "desc": "Elegant rooms with gardens and fireplaces.",
              "cost": 380,
              "unit": "night",
              "time": "Check in 3pm",
              "vibes": [
                "couples"
              ],
              "kids": false,
              "link": "Adelaide Hills boutique accommodation"
            }
          ],
          "coord": {
            "x": 432,
            "y": 122
          }
        },
        {
          "id": "barossa",
          "name": "Barossa Valley",
          "nights": 1,
          "km": 60,
          "mins": 50,
          "morning": [
            {
              "id": "bv-m1",
              "title": "Barossa cellar door tasting",
              "desc": "Taste famous Shiraz at a family-run winery.",
              "cost": 20,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "couples",
                "mates"
              ],
              "kids": false
            },
            {
              "id": "bv-m2",
              "title": "Barossa farmers market",
              "desc": "Local produce, bread and treats (Saturday mornings).",
              "cost": 15,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family",
                "solo",
                "couples"
              ],
              "kids": true
            },
            {
              "id": "bv-m3",
              "title": "Whispering Wall walk",
              "desc": "Walk the dam wall and try the famous whisper trick.",
              "cost": 0,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "family",
                "mates",
                "solo"
              ],
              "kids": true
            }
          ],
          "afternoon": [
            {
              "id": "bv-a1",
              "title": "Barossa wine tour",
              "desc": "Sit back while a guide takes you between cellar doors.",
              "cost": 130,
              "unit": "pp",
              "time": "6 hrs",
              "vibes": [
                "couples",
                "mates",
                "solo"
              ],
              "kids": false,
              "link": "Barossa Valley wine tour"
            },
            {
              "id": "bv-a2",
              "title": "Maggie Beer farm shop",
              "desc": "Free tastings of pate, quince paste and more.",
              "cost": 0,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "couples",
                "family",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "bv-a3",
              "title": "Hot air balloon over the Barossa",
              "desc": "Sunrise flight over vineyards.",
              "cost": 400,
              "unit": "pp",
              "time": "3 hrs",
              "vibes": [
                "couples"
              ],
              "kids": false,
              "link": "Barossa Valley hot air balloon"
            }
          ],
          "food": [
            {
              "id": "bv-f1",
              "title": "Bakery breakfast",
              "desc": "Fresh pastries and a strong coffee.",
              "cost": 15,
              "unit": "pp",
              "time": "40 min",
              "vibes": [
                "family",
                "solo",
                "mates"
              ],
              "kids": true
            },
            {
              "id": "bv-f2",
              "title": "Winery long lunch",
              "desc": "Seasonal dishes matched with local wines.",
              "cost": 90,
              "unit": "pp",
              "time": "2.5 hrs",
              "vibes": [
                "couples"
              ],
              "kids": false
            },
            {
              "id": "bv-f3",
              "title": "Country pub lunch",
              "desc": "Hearty pub classics.",
              "cost": 30,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "mates",
                "family"
              ],
              "kids": true
            }
          ],
          "stay": [
            {
              "id": "bv-s1",
              "title": "Barossa motel",
              "desc": "Simple rooms in the heart of the valley.",
              "cost": 155,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "solo",
                "mates"
              ],
              "kids": true,
              "link": "Barossa Valley motel"
            },
            {
              "id": "bv-s2",
              "title": "Barossa cottage stay",
              "desc": "Self-contained cottage with a garden.",
              "cost": 230,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "family",
                "couples"
              ],
              "kids": true,
              "link": "Barossa Valley cottage"
            },
            {
              "id": "bv-s3",
              "title": "Barossa luxury vineyard retreat",
              "desc": "Premium suites among the vines.",
              "cost": 600,
              "unit": "night",
              "time": "Check in 3pm",
              "vibes": [
                "couples"
              ],
              "kids": false,
              "link": "Barossa Valley luxury accommodation"
            }
          ],
          "coord": {
            "x": 472,
            "y": 54
          }
        },
        {
          "id": "fleurieu",
          "name": "Fleurieu Peninsula",
          "nights": 1,
          "km": 120,
          "mins": 90,
          "morning": [
            {
              "id": "fp-m1",
              "title": "Victor Harbor horse-drawn tram",
              "desc": "Ride the historic tram across the causeway to Granite Island.",
              "cost": 15,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "family"
              ],
              "kids": true,
              "link": "Victor Harbor horse drawn tram"
            },
            {
              "id": "fp-m2",
              "title": "Granite Island walk",
              "desc": "Walk around the island and look for little penguins.",
              "cost": 0,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "fp-m3",
              "title": "Port Elliot surf beach",
              "desc": "Watch the surf and take a dip.",
              "cost": 0,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "mates",
                "solo",
                "family"
              ],
              "kids": true
            }
          ],
          "afternoon": [
            {
              "id": "fp-a1",
              "title": "Southern Ocean kayak tour",
              "desc": "Paddle rugged coastline with a guide.",
              "cost": 90,
              "unit": "pp",
              "time": "2.5 hrs",
              "vibes": [
                "mates",
                "solo",
                "couples"
              ],
              "kids": false,
              "link": "Fleurieu Peninsula kayak tour"
            },
            {
              "id": "fp-a2",
              "title": "McLaren Vale wine tasting",
              "desc": "Taste local wines on the way south.",
              "cost": 20,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "couples",
                "mates"
              ],
              "kids": false
            },
            {
              "id": "fp-a3",
              "title": "Urimbirra wildlife park",
              "desc": "Meet koalas, wombats and reptiles.",
              "cost": 30,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "family"
              ],
              "kids": true,
              "link": "Urimbirra Wildlife Park"
            }
          ],
          "food": [
            {
              "id": "fp-f1",
              "title": "Beachfront cafe breakfast",
              "desc": "Brekkie with sea views.",
              "cost": 24,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "family",
                "solo",
                "couples"
              ],
              "kids": true
            },
            {
              "id": "fp-f2",
              "title": "Fish and chips by the jetty",
              "desc": "Classic seaside takeaway.",
              "cost": 18,
              "unit": "pp",
              "time": "45 min",
              "vibes": [
                "family",
                "mates"
              ],
              "kids": true
            },
            {
              "id": "fp-f3",
              "title": "McLaren Vale cellar door lunch",
              "desc": "Relaxed lunch with local wine.",
              "cost": 60,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "couples"
              ],
              "kids": true
            }
          ],
          "stay": [
            {
              "id": "fp-s1",
              "title": "Victor Harbor holiday park",
              "desc": "Family cabins near the beach.",
              "cost": 160,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "family"
              ],
              "kids": true,
              "link": "Victor Harbor holiday park"
            },
            {
              "id": "fp-s2",
              "title": "Victor Harbor motel",
              "desc": "Affordable rooms close to the foreshore.",
              "cost": 145,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "solo",
                "mates"
              ],
              "kids": true,
              "link": "Victor Harbor motel"
            },
            {
              "id": "fp-s3",
              "title": "Fleurieu coastal retreat",
              "desc": "Stylish stay with ocean views.",
              "cost": 350,
              "unit": "night",
              "time": "Check in 3pm",
              "vibes": [
                "couples"
              ],
              "kids": true,
              "link": "Fleurieu Peninsula accommodation"
            }
          ],
          "coord": {
            "x": 338,
            "y": 192
          }
        },
        {
          "id": "ki",
          "name": "Kangaroo Island",
          "nights": 2,
          "km": 110,
          "mins": 150,
          "morning": [
            {
              "id": "ki-m1",
              "title": "Seal Bay guided beach walk",
              "desc": "Walk on the beach among wild sea lions with a guide.",
              "cost": 60,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family",
                "couples",
                "solo",
                "mates"
              ],
              "kids": true,
              "link": "Seal Bay Kangaroo Island"
            },
            {
              "id": "ki-m2",
              "title": "Remarkable Rocks",
              "desc": "Weird and wonderful granite boulders on the coast.",
              "cost": 0,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "family",
                "couples",
                "mates",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "ki-m3",
              "title": "Admirals Arch",
              "desc": "Boardwalk to a natural rock arch where fur seals rest.",
              "cost": 0,
              "unit": "pp",
              "time": "45 min",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true
            }
          ],
          "afternoon": [
            {
              "id": "ki-a1",
              "title": "Kangaroo Island wildlife park",
              "desc": "Hand-feed kangaroos and meet koalas.",
              "cost": 35,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "family"
              ],
              "kids": true,
              "link": "Kangaroo Island Wildlife Park"
            },
            {
              "id": "ki-a2",
              "title": "Stokes Bay beach",
              "desc": "Find the hidden beach through the rocks.",
              "cost": 0,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "mates",
                "family",
                "couples"
              ],
              "kids": true
            },
            {
              "id": "ki-a3",
              "title": "Kangaroo Island day tour",
              "desc": "Guided tour covering the island highlights.",
              "cost": 220,
              "unit": "pp",
              "time": "8 hrs",
              "vibes": [
                "solo",
                "couples"
              ],
              "kids": true,
              "link": "Kangaroo Island day tour"
            }
          ],
          "food": [
            {
              "id": "ki-f1",
              "title": "Local honey tasting",
              "desc": "Try Ligurian bee honey, unique to the island.",
              "cost": 5,
              "unit": "pp",
              "time": "30 min",
              "vibes": [
                "family",
                "solo",
                "couples"
              ],
              "kids": true
            },
            {
              "id": "ki-f2",
              "title": "Seafood lunch with marron",
              "desc": "Fresh local marron and seafood.",
              "cost": 55,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "couples",
                "mates"
              ],
              "kids": true
            },
            {
              "id": "ki-f3",
              "title": "Pub dinner in Kingscote",
              "desc": "Relaxed pub meal after a big day.",
              "cost": 30,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "mates",
                "family"
              ],
              "kids": true
            }
          ],
          "stay": [
            {
              "id": "ki-s1",
              "title": "Kangaroo Island holiday park cabin",
              "desc": "Budget cabin near the beach.",
              "cost": 170,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "family",
                "mates"
              ],
              "kids": true,
              "link": "Kangaroo Island holiday park"
            },
            {
              "id": "ki-s2",
              "title": "Kangaroo Island motel",
              "desc": "Comfortable rooms in Kingscote.",
              "cost": 180,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "solo",
                "mates"
              ],
              "kids": true,
              "link": "Kingscote motel"
            },
            {
              "id": "ki-s3",
              "title": "Kangaroo Island luxury lodge",
              "desc": "Award-style lodge with incredible views and dining.",
              "cost": 950,
              "unit": "night",
              "time": "Check in 3pm",
              "vibes": [
                "couples"
              ],
              "kids": false,
              "link": "Kangaroo Island luxury lodge"
            }
          ],
          "coord": {
            "x": 160,
            "y": 204
          }
        }
      ],
      "region": "SA",
      "theme": "island",
      "map": {
        "landPath": "M160,0 L640,0 L640,260 L495,260 L455,215 L390,195 L320,208 L295,180 L325,135 L310,85 L270,40 L210,0 Z",
        "extraLandPath": "M76,184 L212,174 L252,196 L236,232 L134,238 L70,218 Z",
        "waterLabel": {
          "text": "Gulf St Vincent",
          "x": 162,
          "y": 112
        },
        "startCoord": {
          "x": 338,
          "y": 106
        }
      }
    },
    {
      "id": "perthmargs",
      "name": "Perth to Margaret River",
      "blurb": "South-west run through Fremantle, Bunbury and Busselton, Dunsborough and Yallingup, to Margaret River.",
      "start": "Perth",
      "stops": [
        {
          "id": "fremantle",
          "name": "Fremantle",
          "nights": 1,
          "km": 20,
          "mins": 30,
          "morning": [
            {
              "id": "fr-m1",
              "title": "Fremantle Markets",
              "desc": "Browse stalls of food, crafts and souvenirs (Fri to Sun).",
              "cost": 0,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family",
                "couples",
                "solo",
                "mates"
              ],
              "kids": true
            },
            {
              "id": "fr-m2",
              "title": "Fremantle Prison tour",
              "desc": "Explore the historic prison, tunnels optional.",
              "cost": 25,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "solo",
                "mates",
                "couples"
              ],
              "kids": false,
              "link": "Fremantle Prison tour"
            },
            {
              "id": "fr-m3",
              "title": "Maritime museum visit",
              "desc": "Ships, submarines and stories of the sea.",
              "cost": 18,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "family",
                "solo"
              ],
              "kids": true,
              "link": "WA Maritime Museum Fremantle"
            }
          ],
          "afternoon": [
            {
              "id": "fr-a1",
              "title": "Bathers Beach swim",
              "desc": "Small sheltered beach near the fishing boat harbour.",
              "cost": 0,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "family"
              ],
              "kids": true
            },
            {
              "id": "fr-a2",
              "title": "Rottnest Island ferry day trip",
              "desc": "Ferry over to meet quokkas and see turquoise bays.",
              "cost": 90,
              "unit": "pp",
              "time": "6 hrs",
              "vibes": [
                "family",
                "couples",
                "mates",
                "solo"
              ],
              "kids": true,
              "link": "Rottnest Island ferry"
            },
            {
              "id": "fr-a3",
              "title": "Cappuccino strip wander",
              "desc": "Cafes, buskers and heritage buildings.",
              "cost": 0,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "couples",
                "solo"
              ],
              "kids": true
            }
          ],
          "food": [
            {
              "id": "fr-f1",
              "title": "Fish and chips at the harbour",
              "desc": "The classic Freo feed by the boats.",
              "cost": 22,
              "unit": "pp",
              "time": "45 min",
              "vibes": [
                "family",
                "mates",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "fr-f2",
              "title": "Cafe brunch on the cappuccino strip",
              "desc": "Great coffee and brunch.",
              "cost": 26,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "couples",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "fr-f3",
              "title": "Little creatures brewery",
              "desc": "Craft beers in an old boat shed.",
              "cost": 35,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "mates",
                "couples"
              ],
              "kids": false
            }
          ],
          "stay": [
            {
              "id": "fr-s1",
              "title": "Fremantle hostel private room",
              "desc": "Budget room in a social hostel.",
              "cost": 120,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "solo",
                "mates"
              ],
              "kids": false,
              "link": "Fremantle hostel private room"
            },
            {
              "id": "fr-s2",
              "title": "Fremantle family apartment",
              "desc": "Apartment with room for the whole crew.",
              "cost": 230,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "family"
              ],
              "kids": true,
              "link": "Fremantle apartment"
            },
            {
              "id": "fr-s3",
              "title": "Fremantle heritage hotel",
              "desc": "Stylish rooms in a historic building.",
              "cost": 330,
              "unit": "night",
              "time": "Check in 3pm",
              "vibes": [
                "couples"
              ],
              "kids": true,
              "link": "Fremantle hotel"
            }
          ],
          "coord": {
            "x": 244,
            "y": 74
          }
        },
        {
          "id": "busselton",
          "name": "Bunbury and Busselton",
          "nights": 1,
          "km": 200,
          "mins": 140,
          "morning": [
            {
              "id": "bu-m1",
              "title": "Dolphin discovery centre",
              "desc": "Learn about the local dolphins, sometimes seen up close.",
              "cost": 15,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family"
              ],
              "kids": true,
              "link": "Bunbury Dolphin Discovery Centre"
            },
            {
              "id": "bu-m2",
              "title": "Busselton Jetty walk",
              "desc": "Stroll one of the longest wooden jetties in the southern hemisphere.",
              "cost": 5,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family",
                "couples",
                "solo",
                "mates"
              ],
              "kids": true
            },
            {
              "id": "bu-m3",
              "title": "Koombana Bay foreshore",
              "desc": "Relaxed walk along the Bunbury waterfront.",
              "cost": 0,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "solo",
                "couples"
              ],
              "kids": true
            }
          ],
          "afternoon": [
            {
              "id": "bu-a1",
              "title": "Underwater observatory",
              "desc": "Go beneath the jetty to see coral and fish.",
              "cost": 40,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "family"
              ],
              "kids": true,
              "link": "Busselton Jetty underwater observatory"
            },
            {
              "id": "bu-a2",
              "title": "Jetty train ride",
              "desc": "Ride the little train to the end of the jetty.",
              "cost": 20,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "family"
              ],
              "kids": true,
              "link": "Busselton Jetty train"
            },
            {
              "id": "bu-a3",
              "title": "Busselton beach swim",
              "desc": "Calm, shallow water great for families.",
              "cost": 0,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "family",
                "mates"
              ],
              "kids": true
            }
          ],
          "food": [
            {
              "id": "bu-f1",
              "title": "Foreshore cafe breakfast",
              "desc": "Coffee and brekkie by the water.",
              "cost": 24,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "solo",
                "couples",
                "family"
              ],
              "kids": true
            },
            {
              "id": "bu-f2",
              "title": "Fish and chips on the jetty lawn",
              "desc": "Takeaway eaten on the grass.",
              "cost": 18,
              "unit": "pp",
              "time": "45 min",
              "vibes": [
                "family",
                "mates"
              ],
              "kids": true
            },
            {
              "id": "bu-f3",
              "title": "Waterfront dinner",
              "desc": "Seafood and wine with sunset views.",
              "cost": 60,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "couples"
              ],
              "kids": true
            }
          ],
          "stay": [
            {
              "id": "bu-s1",
              "title": "Busselton holiday park",
              "desc": "Cabins close to the beach.",
              "cost": 165,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "family"
              ],
              "kids": true,
              "link": "Busselton holiday park"
            },
            {
              "id": "bu-s2",
              "title": "Bunbury motel",
              "desc": "Affordable rooms near the foreshore.",
              "cost": 140,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "solo",
                "mates"
              ],
              "kids": true,
              "link": "Bunbury motel"
            },
            {
              "id": "bu-s3",
              "title": "Busselton beachfront resort",
              "desc": "Resort with pools and ocean views.",
              "cost": 320,
              "unit": "night",
              "time": "Check in 3pm",
              "vibes": [
                "couples",
                "family"
              ],
              "kids": true,
              "link": "Busselton resort"
            }
          ],
          "coord": {
            "x": 256,
            "y": 142
          }
        },
        {
          "id": "yallingup",
          "name": "Dunsborough and Yallingup",
          "nights": 1,
          "km": 50,
          "mins": 40,
          "morning": [
            {
              "id": "ya-m1",
              "title": "Ngilgi Cave tour",
              "desc": "See amazing limestone formations underground.",
              "cost": 30,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "family",
                "solo",
                "couples"
              ],
              "kids": true,
              "link": "Ngilgi Cave"
            },
            {
              "id": "ya-m2",
              "title": "Yallingup beach surf watch",
              "desc": "Watch surfers tackle the famous break.",
              "cost": 0,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "mates",
                "solo",
                "couples"
              ],
              "kids": true
            },
            {
              "id": "ya-m3",
              "title": "Cape Naturaliste Lighthouse",
              "desc": "Climb the lighthouse for ocean views and whale spotting in season.",
              "cost": 15,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true
            }
          ],
          "afternoon": [
            {
              "id": "ya-a1",
              "title": "Meelup Beach swim",
              "desc": "Calm, clear bay perfect for snorkelling.",
              "cost": 0,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "family",
                "couples"
              ],
              "kids": true
            },
            {
              "id": "ya-a2",
              "title": "Canal Rocks walk",
              "desc": "Cross the bridge and explore the rock channels.",
              "cost": 0,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "family",
                "mates",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "ya-a3",
              "title": "Whale watching cruise",
              "desc": "See humpbacks and southern rights in season.",
              "cost": 110,
              "unit": "pp",
              "time": "3 hrs",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true,
              "link": "Dunsborough whale watching"
            }
          ],
          "food": [
            {
              "id": "ya-f1",
              "title": "Bakery breakfast pie",
              "desc": "Famous local pies for brekkie.",
              "cost": 12,
              "unit": "pp",
              "time": "30 min",
              "vibes": [
                "family",
                "mates",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "ya-f2",
              "title": "Winery lunch",
              "desc": "Local produce and wines.",
              "cost": 65,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "couples"
              ],
              "kids": true
            },
            {
              "id": "ya-f3",
              "title": "Brewery dinner",
              "desc": "Craft beer and wood-fired pizza.",
              "cost": 35,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "mates",
                "family"
              ],
              "kids": true
            }
          ],
          "stay": [
            {
              "id": "ya-s1",
              "title": "Dunsborough holiday park",
              "desc": "Family cabins near the bay.",
              "cost": 175,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "family"
              ],
              "kids": true,
              "link": "Dunsborough holiday park"
            },
            {
              "id": "ya-s2",
              "title": "Yallingup budget chalet",
              "desc": "Simple chalet in the bush.",
              "cost": 150,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "solo",
                "mates"
              ],
              "kids": true,
              "link": "Yallingup chalet"
            },
            {
              "id": "ya-s3",
              "title": "Dunsborough luxury villa",
              "desc": "Private villa with pool and ocean views.",
              "cost": 480,
              "unit": "night",
              "time": "Check in 3pm",
              "vibes": [
                "couples"
              ],
              "kids": true,
              "link": "Dunsborough luxury accommodation"
            }
          ],
          "coord": {
            "x": 196,
            "y": 174
          }
        },
        {
          "id": "margs",
          "name": "Margaret River",
          "nights": 2,
          "km": 35,
          "mins": 30,
          "morning": [
            {
              "id": "mr-m1",
              "title": "Mammoth Cave",
              "desc": "Self-guided walk through a huge limestone cave.",
              "cost": 25,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "family",
                "solo",
                "couples"
              ],
              "kids": true,
              "link": "Mammoth Cave Margaret River"
            },
            {
              "id": "mr-m2",
              "title": "Surfers Point watch",
              "desc": "Watch the surfers from the boardwalk.",
              "cost": 0,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "mates",
                "solo",
                "family"
              ],
              "kids": true
            },
            {
              "id": "mr-m3",
              "title": "Boranup Forest drive",
              "desc": "Drive through towering karri trees.",
              "cost": 0,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "couples",
                "family",
                "solo"
              ],
              "kids": true
            }
          ],
          "afternoon": [
            {
              "id": "mr-a1",
              "title": "Margaret River wine tasting",
              "desc": "Taste award-winning wines at a cellar door.",
              "cost": 20,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "couples",
                "mates"
              ],
              "kids": false
            },
            {
              "id": "mr-a2",
              "title": "Cape Leeuwin Lighthouse",
              "desc": "See where the Indian and Southern Oceans meet.",
              "cost": 20,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true,
              "link": "Cape Leeuwin Lighthouse"
            },
            {
              "id": "mr-a3",
              "title": "Margaret River chocolate factory",
              "desc": "Free samples and handmade chocolates.",
              "cost": 10,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "family"
              ],
              "kids": true
            }
          ],
          "food": [
            {
              "id": "mr-f1",
              "title": "Town cafe brunch",
              "desc": "Brunch and coffee in the main street.",
              "cost": 26,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "solo",
                "couples",
                "family"
              ],
              "kids": true
            },
            {
              "id": "mr-f2",
              "title": "Cheese and providore tasting",
              "desc": "Local cheeses, olives and bread.",
              "cost": 25,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "couples",
                "mates",
                "family"
              ],
              "kids": true
            },
            {
              "id": "mr-f3",
              "title": "Winery long lunch",
              "desc": "Long lunch among the vines.",
              "cost": 85,
              "unit": "pp",
              "time": "2.5 hrs",
              "vibes": [
                "couples"
              ],
              "kids": false
            }
          ],
          "stay": [
            {
              "id": "mr-s1",
              "title": "Margaret River holiday park",
              "desc": "Cabins in bush surrounds.",
              "cost": 170,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "family",
                "mates"
              ],
              "kids": true,
              "link": "Margaret River holiday park"
            },
            {
              "id": "mr-s2",
              "title": "Margaret River motel",
              "desc": "Affordable rooms in town.",
              "cost": 160,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "solo",
                "mates"
              ],
              "kids": true,
              "link": "Margaret River motel"
            },
            {
              "id": "mr-s3",
              "title": "Margaret River vineyard retreat",
              "desc": "Luxury stay among the vines.",
              "cost": 520,
              "unit": "night",
              "time": "Check in 3pm",
              "vibes": [
                "couples"
              ],
              "kids": false,
              "link": "Margaret River luxury accommodation"
            }
          ],
          "coord": {
            "x": 224,
            "y": 224
          }
        }
      ],
      "region": "WA",
      "theme": "sunset",
      "map": {
        "landPath": "M215,0 L640,0 L640,260 L210,260 L195,215 L175,182 L225,165 L250,130 L240,85 L220,40 Z",
        "waterLabel": {
          "text": "Indian Ocean",
          "x": 92,
          "y": 135
        },
        "startCoord": {
          "x": 274,
          "y": 36
        }
      }
    },
    {
      "id": "daintree",
      "name": "Cairns to Port Douglas & Daintree",
      "region": "QLD",
      "theme": "rainforest",
      "blurb": "Tropical North Queensland drive from reef marinas and rainforest cableways to Port Douglas and Cape Tribulation.",
      "start": "Cairns",
      "map": {
        "landPath": "M0,0 L395,0 L365,45 L380,95 L415,148 L455,200 L485,260 L0,260 Z",
        "waterLabel": {
          "text": "Coral Sea",
          "x": 545,
          "y": 122
        },
        "startCoord": {
          "x": 506,
          "y": 240
        }
      },
      "stops": [
        {
          "id": "cairns",
          "name": "Cairns",
          "nights": 1,
          "km": 10,
          "mins": 15,
          "coord": {
            "x": 416,
            "y": 190
          },
          "morning": [
            {
              "id": "cn-m1",
              "title": "Cairns Esplanade Lagoon swim",
              "desc": "Start the trip with a dip in the saltwater lagoon and a wander along the waterfront boardwalk.",
              "cost": 0,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family",
                "couples",
                "mates",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "cn-m2",
              "title": "Green Island half-day reef trip",
              "desc": "Fast catamaran out to coral gardens with glass-bottom boat viewing and snorkelling.",
              "cost": 135,
              "unit": "pp",
              "time": "4 hrs",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true,
              "link": "Green Island Cairns reef tour"
            },
            {
              "id": "cn-m3",
              "title": "Cairns Aquarium and reef gallery",
              "desc": "Air-conditioned look at Great Barrier Reef sharks, rays and rainforest critters.",
              "cost": 52,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true,
              "link": "Cairns Aquarium tickets"
            }
          ],
          "afternoon": [
            {
              "id": "cn-a1",
              "title": "Cairns Botanic Gardens stroll",
              "desc": "Easy flat loop through tropical palms, orchids and boardwalk wetlands.",
              "cost": 0,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "cn-a2",
              "title": "Rusty's Markets fruit tasting",
              "desc": "Sample local mangoes, dragonfruit and iced tropical juices under the market roof.",
              "cost": 15,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "family",
                "couples",
                "mates",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "cn-a3",
              "title": "Trinity Inlet sunset cruise",
              "desc": "Calm river cruise with snacks and views over the mountains behind Cairns.",
              "cost": 68,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "couples",
                "mates"
              ],
              "kids": false,
              "link": "Cairns sunset harbour cruise"
            }
          ],
          "food": [
            {
              "id": "cn-f1",
              "title": "Esplanade fish and chips",
              "desc": "Fresh local barramundi and chips eaten by the lagoon lawns.",
              "cost": 24,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "family",
                "mates",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "cn-f2",
              "title": "Waterfront cafe brunch",
              "desc": "Iced coffee, tropical fruit bowls and eggs overlooking the marina.",
              "cost": 28,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "couples",
                "solo",
                "family"
              ],
              "kids": true
            },
            {
              "id": "cn-f3",
              "title": "Prawn Star marina seafood",
              "desc": "Share cold prawns, oysters and bugs on a working trawler at the wharf.",
              "cost": 65,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "couples",
                "mates"
              ],
              "kids": false
            }
          ],
          "stay": [
            {
              "id": "cn-s1",
              "title": "Cairns Coconut Holiday Resort",
              "desc": "Family cabins with splash park, mini golf and shady tropical pools.",
              "cost": 195,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "family"
              ],
              "kids": true,
              "link": "Cairns holiday park family cabins"
            },
            {
              "id": "cn-s2",
              "title": "Cairns Esplanade hotel",
              "desc": "Walkable central rooms close to the lagoon and marina departures.",
              "cost": 245,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "couples",
                "mates",
                "solo"
              ],
              "kids": true,
              "link": "Cairns Esplanade hotel"
            },
            {
              "id": "cn-s3",
              "title": "Cairns waterfront luxury resort",
              "desc": "Lagoon pool, ocean views and dining right on the esplanade.",
              "cost": 430,
              "unit": "night",
              "time": "Check in 3pm",
              "vibes": [
                "couples"
              ],
              "kids": true,
              "link": "Cairns luxury waterfront hotel"
            }
          ]
        },
        {
          "id": "palmcove",
          "name": "Palm Cove & Kuranda",
          "nights": 1,
          "km": 30,
          "mins": 35,
          "coord": {
            "x": 372,
            "y": 142
          },
          "morning": [
            {
              "id": "pc-m1",
              "title": "Skyrail Rainforest Cableway",
              "desc": "Glide over ancient rainforest canopy to Kuranda with two boardwalk stops along the way.",
              "cost": 70,
              "unit": "pp",
              "time": "2.5 hrs",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true,
              "link": "Skyrail Rainforest Cableway Kuranda"
            },
            {
              "id": "pc-m2",
              "title": "Palm Cove jetty and beach walk",
              "desc": "Early morning stroll beneath paperbark trees with views out to Double Island.",
              "cost": 0,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "pc-m3",
              "title": "Double Island kayak tour",
              "desc": "Guided sea kayak across calm water to spot turtles and shovel-nose rays.",
              "cost": 95,
              "unit": "pp",
              "time": "2.5 hrs",
              "vibes": [
                "mates",
                "couples",
                "solo"
              ],
              "kids": false,
              "link": "Palm Cove Double Island kayak tour"
            }
          ],
          "afternoon": [
            {
              "id": "pc-a1",
              "title": "Kuranda Scenic Railway return",
              "desc": "Heritage train winding past Barron Falls and through hand-carved mountain tunnels.",
              "cost": 65,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true,
              "link": "Kuranda Scenic Railway tickets"
            },
            {
              "id": "pc-a2",
              "title": "Hartley's Crocodile Adventures",
              "desc": "Boat cruise on the lagoon to see saltwater crocs and cassowaries safely up close.",
              "cost": 48,
              "unit": "pp",
              "time": "3 hrs",
              "vibes": [
                "family",
                "mates"
              ],
              "kids": true,
              "link": "Hartleys Crocodile Adventures Cairns"
            },
            {
              "id": "pc-a3",
              "title": "Palm Cove beachfront resort pool afternoon",
              "desc": "Slow down under the palms with a swim and an afternoon gelato on Williams Esplanade.",
              "cost": 12,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true
            }
          ],
          "food": [
            {
              "id": "pc-f1",
              "title": "Williams Esplanade coffee and bakery",
              "desc": "Quick iced latte and pastries across from the beach.",
              "cost": 22,
              "unit": "pp",
              "time": "45 min",
              "vibes": [
                "family",
                "solo",
                "mates"
              ],
              "kids": true
            },
            {
              "id": "pc-f2",
              "title": "Beachfront bistro lunch",
              "desc": "Fresh reef fish tacos, salads and cold drinks under the palms.",
              "cost": 42,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "couples",
                "family",
                "mates"
              ],
              "kids": true
            },
            {
              "id": "pc-f3",
              "title": "Nu Nu style beachfront dinner",
              "desc": "Modern tropical Australian menu with ocean breeze right beside the sand.",
              "cost": 85,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "couples"
              ],
              "kids": false
            }
          ],
          "stay": [
            {
              "id": "pc-s1",
              "title": "Palm Cove family apartments",
              "desc": "Two-bedroom resort apartment with pool access a short stroll from the jetty.",
              "cost": 235,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "family",
                "mates"
              ],
              "kids": true,
              "link": "Palm Cove family apartment"
            },
            {
              "id": "pc-s2",
              "title": "Palm Cove boutique motel",
              "desc": "Bright tropical rooms tucked one street back from the esplanade.",
              "cost": 185,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "solo",
                "mates"
              ],
              "kids": true,
              "link": "Palm Cove hotel"
            },
            {
              "id": "pc-s3",
              "title": "Palm Cove luxury beachfront resort",
              "desc": "Swim-up suites and day spa right on the palm-lined foreshore.",
              "cost": 460,
              "unit": "night",
              "time": "Check in 3pm",
              "vibes": [
                "couples"
              ],
              "kids": true,
              "link": "Palm Cove luxury resort"
            }
          ]
        },
        {
          "id": "portdouglas",
          "name": "Port Douglas",
          "nights": 2,
          "km": 45,
          "mins": 45,
          "coord": {
            "x": 356,
            "y": 92
          },
          "morning": [
            {
              "id": "pd-m1",
              "title": "Great Barrier Reef outer reef snorkel",
              "desc": "Full-day boat out to Agincourt Reef with snorkel gear, lunch and coral viewing.",
              "cost": 265,
              "unit": "pp",
              "time": "6 hrs",
              "vibes": [
                "family",
                "couples",
                "mates",
                "solo"
              ],
              "kids": true,
              "link": "Port Douglas Great Barrier Reef tour"
            },
            {
              "id": "pd-m2",
              "title": "Four Mile Beach sunrise walk",
              "desc": "Hard-packed golden sand stretching south with Flagstaff Hill lookout at the northern end.",
              "cost": 0,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "pd-m3",
              "title": "Low Isles sailing and turtle snorkel",
              "desc": "Relaxed catamaran trip to a sandy coral cay known for green sea turtles.",
              "cost": 195,
              "unit": "pp",
              "time": "5 hrs",
              "vibes": [
                "family",
                "couples"
              ],
              "kids": true,
              "link": "Port Douglas Low Isles sailing tour"
            }
          ],
          "afternoon": [
            {
              "id": "pd-a1",
              "title": "Wildlife Habitat Port Douglas",
              "desc": "Walk-through aviaries and boardwalks with wallabies, koalas and reef birds.",
              "cost": 46,
              "unit": "pp",
              "time": "2.5 hrs",
              "vibes": [
                "family",
                "solo"
              ],
              "kids": true,
              "link": "Wildlife Habitat Port Douglas tickets"
            },
            {
              "id": "pd-a2",
              "title": "Mossman Gorge boardwalk and shuttle",
              "desc": "Crystal-clear granite swimming holes and suspension bridge inside World Heritage rainforest.",
              "cost": 15,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "family",
                "couples",
                "mates",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "pd-a3",
              "title": "Macrossan Street browse and sunset sail",
              "desc": "Browse local boutiques before boarding a twilight yacht from Crystalbrook Marina.",
              "cost": 75,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "couples",
                "mates"
              ],
              "kids": false,
              "link": "Port Douglas sunset sail"
            }
          ],
          "food": [
            {
              "id": "pd-f1",
              "title": "Macrossan Street cafe and gelato",
              "desc": "Casual burgers, tropical smoothies and mango sorbet in the village.",
              "cost": 26,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "family",
                "solo",
                "mates"
              ],
              "kids": true
            },
            {
              "id": "pd-f2",
              "title": "Marina pub lunch",
              "desc": "Cold drinks, schnitzels and reef fish overlooking the yachts.",
              "cost": 38,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family",
                "mates"
              ],
              "kids": true
            },
            {
              "id": "pd-f3",
              "title": "Port Douglas fine tropical dining",
              "desc": "Candlelit seafood and North Queensland produce under lantern-lit palms.",
              "cost": 92,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "couples"
              ],
              "kids": false
            }
          ],
          "stay": [
            {
              "id": "pd-s1",
              "title": "Port Douglas lagoon resort apartment",
              "desc": "Spacious self-contained apartments with huge heated resort pools for kids.",
              "cost": 250,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "family",
                "mates"
              ],
              "kids": true,
              "link": "Port Douglas family resort"
            },
            {
              "id": "pd-s2",
              "title": "Port Douglas motel near Four Mile Beach",
              "desc": "Clean tropical rooms with pool and easy walk into town.",
              "cost": 190,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "solo",
                "mates"
              ],
              "kids": true,
              "link": "Port Douglas accommodation"
            },
            {
              "id": "pd-s3",
              "title": "Port Douglas luxury villa retreat",
              "desc": "Private plunge pool villa tucked beside the rainforest and beach.",
              "cost": 520,
              "unit": "night",
              "time": "Check in 3pm",
              "vibes": [
                "couples"
              ],
              "kids": false,
              "link": "Port Douglas luxury villa"
            }
          ]
        },
        {
          "id": "daintree",
          "name": "Daintree & Cape Tribulation",
          "nights": 1,
          "km": 85,
          "mins": 105,
          "coord": {
            "x": 342,
            "y": 42
          },
          "morning": [
            {
              "id": "dt-m1",
              "title": "Daintree River wildlife cruise",
              "desc": "Quiet solar-electric boat spotting estuarine crocs, kingfishers and tree snakes.",
              "cost": 42,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family",
                "couples",
                "mates",
                "solo"
              ],
              "kids": true,
              "link": "Daintree River wildlife cruise"
            },
            {
              "id": "dt-m2",
              "title": "Jindalba and Dubuji boardwalks",
              "desc": "Free shaded timber walks through fan palms, mangroves and ancient ferns.",
              "cost": 0,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "dt-m3",
              "title": "Daintree Discovery Centre canopy tower",
              "desc": "Climb the 23-metre rainforest tower with audio guide and dinosaur trail for kids.",
              "cost": 42,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "family",
                "solo"
              ],
              "kids": true,
              "link": "Daintree Discovery Centre tickets"
            }
          ],
          "afternoon": [
            {
              "id": "dt-a1",
              "title": "Cape Tribulation beach and Kulki Lookout",
              "desc": "Where the rainforest literally meets the reef on a wide sweeping curve of sand.",
              "cost": 0,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family",
                "couples",
                "mates",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "dt-a2",
              "title": "Rainforest zipline canopy tour",
              "desc": "Guided zip lines between huge rainforest trees with wildlife commentary.",
              "cost": 135,
              "unit": "pp",
              "time": "2.5 hrs",
              "vibes": [
                "family",
                "mates",
                "couples"
              ],
              "kids": true,
              "link": "Cape Tribulation zipline tour"
            },
            {
              "id": "dt-a3",
              "title": "Ocean Safari half-day reef snorkel",
              "desc": "Fast RIB boat directly from Cape Tribulation beach to Mackay Coral Cay.",
              "cost": 195,
              "unit": "pp",
              "time": "3.5 hrs",
              "vibes": [
                "couples",
                "mates"
              ],
              "kids": false,
              "link": "Cape Tribulation Ocean Safari reef tour"
            }
          ],
          "food": [
            {
              "id": "dt-f1",
              "title": "Daintree exotic fruit ice cream cup",
              "desc": "Famous four-scoop tasting cup made with black sapote, wattleseed and local fruits.",
              "cost": 12,
              "unit": "pp",
              "time": "30 min",
              "vibes": [
                "family",
                "couples",
                "mates",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "dt-f2",
              "title": "Cape Tribulation woodfired pizza",
              "desc": "Casual open-air pizza and cold drinks surrounded by jungle.",
              "cost": 28,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "family",
                "mates",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "dt-f3",
              "title": "Rainforest lodge bistro dinner",
              "desc": "Seasonal tropical dinner listening to frogs and night birds in the canopy.",
              "cost": 68,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "couples"
              ],
              "kids": false
            }
          ],
          "stay": [
            {
              "id": "dt-s1",
              "title": "Cape Tribulation rainforest cabins",
              "desc": "Timber cabins nestled in the jungle a short walk from the beach.",
              "cost": 195,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "family",
                "mates"
              ],
              "kids": true,
              "link": "Cape Tribulation rainforest cabins"
            },
            {
              "id": "dt-s2",
              "title": "Daintree Village eco bungalow",
              "desc": "Simple quiet stay south of the ferry close to early morning river cruises.",
              "cost": 165,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "solo",
                "mates"
              ],
              "kids": true,
              "link": "Daintree Village accommodation"
            },
            {
              "id": "dt-s3",
              "title": "Daintree luxury treehouse ecolodge",
              "desc": "Secluded rainforest pavilions with open-air balconies and day spa.",
              "cost": 490,
              "unit": "night",
              "time": "Check in 3pm",
              "vibes": [
                "couples"
              ],
              "kids": false,
              "link": "Daintree luxury ecolodge"
            }
          ]
        }
      ]
    },
    {
      "id": "taseast",
      "name": "Tasmania East Coast Loop",
      "region": "TAS",
      "theme": "tasmania",
      "blurb": "Hobart to the Bay of Fires via Maria Island ferries, Wineglass Bay granite peaks and penguins at Bicheno.",
      "start": "Hobart",
      "map": {
        "landPath": "M75,18 L385,28 L425,75 L418,125 L442,155 L412,188 L378,225 L315,248 L215,245 L130,210 L95,145 Z",
        "extraLandPath": "M442,186 L464,178 L470,204 L448,212 Z",
        "waterLabel": {
          "text": "Tasman Sea",
          "x": 548,
          "y": 142
        },
        "startCoord": {
          "x": 214,
          "y": 230
        }
      },
      "stops": [
        {
          "id": "hobart",
          "name": "Hobart",
          "nights": 1,
          "km": 15,
          "mins": 20,
          "coord": {
            "x": 318,
            "y": 212
          },
          "morning": [
            {
              "id": "hb-m1",
              "title": "kunanyi / Mount Wellington summit",
              "desc": "Drive to the pinnacle lookout for sweeping views over Hobart, the Derwent and Bruny Island.",
              "cost": 0,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family",
                "couples",
                "mates",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "hb-m2",
              "title": "Salamanca Place and Battery Point walk",
              "desc": "Wander sandstone lanes, bakeries and historic cottages right beside the docks.",
              "cost": 0,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "hb-m3",
              "title": "MONA ferry and museum visit",
              "desc": "Fast catamaran up the Derwent to Australia's boldest underground art museum.",
              "cost": 65,
              "unit": "pp",
              "time": "3.5 hrs",
              "vibes": [
                "couples",
                "mates",
                "solo"
              ],
              "kids": false,
              "link": "MONA Hobart ferry and entry"
            }
          ],
          "afternoon": [
            {
              "id": "hb-a1",
              "title": "Bonorong Wildlife Sanctuary",
              "desc": "Meet Tasmanian devils, hand-feed forester kangaroos and learn about wildlife rescue.",
              "cost": 38,
              "unit": "pp",
              "time": "2.5 hrs",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true,
              "link": "Bonorong Wildlife Sanctuary Hobart"
            },
            {
              "id": "hb-a2",
              "title": "Hobart harbour kayak paddle",
              "desc": "Gentle guided paddle past historic wharves and tall ships on the Derwent.",
              "cost": 85,
              "unit": "pp",
              "time": "2.5 hrs",
              "vibes": [
                "mates",
                "couples",
                "solo"
              ],
              "kids": false,
              "link": "Hobart waterfront kayak tour"
            },
            {
              "id": "hb-a3",
              "title": "Royal Tasmanian Botanical Gardens",
              "desc": "Stroll through heritage trees, Japanese gardens and the subantarctic plant house.",
              "cost": 0,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true
            }
          ],
          "food": [
            {
              "id": "hb-f1",
              "title": "Constitution Dock fish punts",
              "desc": "Fresh Tasmanian flathead, calamari and chips eaten right on the pier.",
              "cost": 24,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "family",
                "mates",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "hb-f2",
              "title": "Battery Point bakery scallop pie",
              "desc": "Grab a classic curried scallop pie and a flat white in historic lanes.",
              "cost": 20,
              "unit": "pp",
              "time": "45 min",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "hb-f3",
              "title": "Waterfront Tasmanian seafood dinner",
              "desc": "Local oysters, wallaby or blue-eye trevalla paired with cool-climate pinot.",
              "cost": 88,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "couples",
                "mates"
              ],
              "kids": false
            }
          ],
          "stay": [
            {
              "id": "hb-s1",
              "title": "Hobart waterfront family apartments",
              "desc": "Two-bedroom apartments within an easy stroll of Salamanca and the docks.",
              "cost": 235,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "family",
                "mates"
              ],
              "kids": true,
              "link": "Hobart waterfront family apartment"
            },
            {
              "id": "hb-s2",
              "title": "Sandy Bay motel",
              "desc": "Handy budget-friendly base with free parking five minutes from town.",
              "cost": 165,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "solo",
                "mates"
              ],
              "kids": true,
              "link": "Hobart Sandy Bay motel"
            },
            {
              "id": "hb-s3",
              "title": "Hobart wharf boutique hotel",
              "desc": "Converted heritage storehouse rooms looking straight over the marina.",
              "cost": 410,
              "unit": "night",
              "time": "Check in 3pm",
              "vibes": [
                "couples"
              ],
              "kids": true,
              "link": "Hobart luxury waterfront hotel"
            }
          ]
        },
        {
          "id": "orford",
          "name": "Orford & Maria Island",
          "nights": 1,
          "km": 80,
          "mins": 70,
          "coord": {
            "x": 404,
            "y": 168
          },
          "morning": [
            {
              "id": "or-m1",
              "title": "Maria Island ferry from Triabunna",
              "desc": "30-minute crossing to a car-free island packed with wombats, Cape Barren geese and convict ruins.",
              "cost": 58,
              "unit": "pp",
              "time": "4 hrs",
              "vibes": [
                "family",
                "couples",
                "mates",
                "solo"
              ],
              "kids": true,
              "link": "Maria Island ferry Triabunna"
            },
            {
              "id": "or-m2",
              "title": "Painted Cliffs boardwalk walk",
              "desc": "Easy coastal walk on Maria Island to swirling sandstone cliffs best seen at low tide.",
              "cost": 0,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "or-m3",
              "title": "Maria Island bike hire loop",
              "desc": "Hire mountain bikes at Darlington and cruise dirt tracks between beaches and fossil cliffs.",
              "cost": 45,
              "unit": "pp",
              "time": "3 hrs",
              "vibes": [
                "family",
                "mates",
                "couples"
              ],
              "kids": true,
              "link": "Maria Island bike hire"
            }
          ],
          "afternoon": [
            {
              "id": "or-a1",
              "title": "Fossil Cliffs coastal circuit",
              "desc": "Breezy clifftop walk past millions of ancient marine fossils embedded in the rock.",
              "cost": 0,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "or-a2",
              "title": "Spring Beach and Raspins Beach stroll",
              "desc": "Quiet sheltered white sand beaches with turquoise water back on the Orford mainland.",
              "cost": 0,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "or-a3",
              "title": "East Coast vineyard cellar door",
              "desc": "Stop along the Great Eastern Drive for cool-climate chardonnay and pinot noir.",
              "cost": 22,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "couples",
                "mates"
              ],
              "kids": false
            }
          ],
          "food": [
            {
              "id": "or-f1",
              "title": "Triabunna wharf fish van",
              "desc": "Hot crispy fish and chips right beside the Maria Island ferry terminal.",
              "cost": 22,
              "unit": "pp",
              "time": "45 min",
              "vibes": [
                "family",
                "mates",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "or-f2",
              "title": "Orford cafe lunch",
              "desc": "Toasted focaccias, homemade cakes and great coffee near the Prosser River.",
              "cost": 26,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "or-f3",
              "title": "Swansea coastal bistro dinner",
              "desc": "Relaxed dinner featuring local mussels, lamb and East Coast wines.",
              "cost": 62,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "couples",
                "mates"
              ],
              "kids": false
            }
          ],
          "stay": [
            {
              "id": "or-s1",
              "title": "Orford beachfront holiday units",
              "desc": "Easy family cabins steps from the beach and short drive to the ferry.",
              "cost": 185,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "family",
                "mates"
              ],
              "kids": true,
              "link": "Orford Tasmania holiday accommodation"
            },
            {
              "id": "or-s2",
              "title": "Triabunna harbour motel",
              "desc": "Simple tidy rooms minutes from the Maria Island boat ramp.",
              "cost": 150,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "solo",
                "mates"
              ],
              "kids": true,
              "link": "Triabunna motel"
            },
            {
              "id": "or-s3",
              "title": "Orford coastal retreat cottage",
              "desc": "Architect-designed shack with ocean deck and wood fire.",
              "cost": 360,
              "unit": "night",
              "time": "Check in 3pm",
              "vibes": [
                "couples"
              ],
              "kids": true,
              "link": "Orford Tasmania boutique stay"
            }
          ]
        },
        {
          "id": "freycinet",
          "name": "Freycinet & Coles Bay",
          "nights": 2,
          "km": 115,
          "mins": 100,
          "coord": {
            "x": 420,
            "y": 128
          },
          "morning": [
            {
              "id": "fr-m1",
              "title": "Wineglass Bay Lookout walk",
              "desc": "Steady 45-minute climb through granite boulders to Tasmania's most famous crescent beach view.",
              "cost": 0,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "family",
                "couples",
                "mates",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "fr-m2",
              "title": "Wineglass Bay scenic boat cruise",
              "desc": "Half-day catamaran past pink granite cliffs, sea caves, dolphins and seals.",
              "cost": 155,
              "unit": "pp",
              "time": "4.5 hrs",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true,
              "link": "Wineglass Bay cruise Coles Bay"
            },
            {
              "id": "fr-m3",
              "title": "Freycinet sea kayak morning paddle",
              "desc": "Glide across crystal-clear Coles Bay under the Hazards mountains with hot coffee on the beach.",
              "cost": 120,
              "unit": "pp",
              "time": "3 hrs",
              "vibes": [
                "couples",
                "mates",
                "solo"
              ],
              "kids": false,
              "link": "Freycinet sea kayak tour"
            }
          ],
          "afternoon": [
            {
              "id": "fr-a1",
              "title": "Cape Tourville Lighthouse boardwalk",
              "desc": "Flat 20-minute loop with dramatic ocean drops and whale-spotting platforms.",
              "cost": 0,
              "unit": "pp",
              "time": "45 min",
              "vibes": [
                "family",
                "couples",
                "mates",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "fr-a2",
              "title": "Honeymoon Bay and Sleepy Bay swim",
              "desc": "Sheltered rocky coves with glowing orange lichen and calm clear water.",
              "cost": 0,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "fr-a3",
              "title": "Freycinet Marine Farm oyster tasting",
              "desc": "Sit at timber tables eating freshly shucked Pacific oysters and mussels straight from the bay.",
              "cost": 38,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "couples",
                "mates",
                "family"
              ],
              "kids": true
            }
          ],
          "food": [
            {
              "id": "fr-f1",
              "title": "Coles Bay bakery and coffee",
              "desc": "Warm sausage rolls, pies and coffee to fuel up before the lookout climb.",
              "cost": 18,
              "unit": "pp",
              "time": "45 min",
              "vibes": [
                "family",
                "mates",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "fr-f2",
              "title": "Devil's Corner cellar door woodfired pizza",
              "desc": "Climb the lookout tower and enjoy pizza and gelato overlooking Moulting Lagoon.",
              "cost": 34,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family",
                "couples",
                "mates"
              ],
              "kids": true
            },
            {
              "id": "fr-f3",
              "title": "Coles Bay waterfront dining",
              "desc": "Seasonal Tasmanian seafood with sunset views turning the Hazards pink.",
              "cost": 85,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "couples"
              ],
              "kids": false
            }
          ],
          "stay": [
            {
              "id": "fr-s1",
              "title": "Coles Bay family holiday cabins",
              "desc": "Comfortable bush cabins close to Muirs Beach and the national park gate.",
              "cost": 225,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "family",
                "mates"
              ],
              "kids": true,
              "link": "Coles Bay family cabins"
            },
            {
              "id": "fr-s2",
              "title": "Coles Bay budget motel rooms",
              "desc": "Clean simple rooms right in town near cafes and the jetty.",
              "cost": 185,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "solo",
                "mates"
              ],
              "kids": true,
              "link": "Coles Bay motel"
            },
            {
              "id": "fr-s3",
              "title": "Freycinet National Park coastal pavilion",
              "desc": "Architectural timber suites nestled inside the park overlooking Great Oyster Bay.",
              "cost": 540,
              "unit": "night",
              "time": "Check in 3pm",
              "vibes": [
                "couples"
              ],
              "kids": false,
              "link": "Freycinet Lodge luxury stay"
            }
          ]
        },
        {
          "id": "bicheno",
          "name": "Bicheno & Bay of Fires",
          "nights": 1,
          "km": 120,
          "mins": 105,
          "coord": {
            "x": 400,
            "y": 60
          },
          "morning": [
            {
              "id": "bi-m1",
              "title": "Bicheno Blowhole and rock pools",
              "desc": "Watch ocean swells shoot plumes of spray through granite cracks right near town.",
              "cost": 0,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "family",
                "couples",
                "mates",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "bi-m2",
              "title": "Bay of Fires white sand beaches",
              "desc": "Drive north to Binalong Bay and The Gardens for dazzling white sand and orange granite boulders.",
              "cost": 0,
              "unit": "pp",
              "time": "2.5 hrs",
              "vibes": [
                "family",
                "couples",
                "mates",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "bi-m3",
              "title": "Bay of Fires eco boat tour",
              "desc": "Zip along the granite coastline spotting sea eagles, dolphins and hidden coves.",
              "cost": 135,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "couples",
                "mates",
                "family"
              ],
              "kids": true,
              "link": "Bay of Fires eco boat tour"
            }
          ],
          "afternoon": [
            {
              "id": "bi-a1",
              "title": "East Coast Natureworld wildlife park",
              "desc": "Afternoon Tasmanian devil feeding and open lagoons full of native birds and kangaroos.",
              "cost": 36,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "family",
                "solo"
              ],
              "kids": true,
              "link": "East Coast Natureworld Bicheno"
            },
            {
              "id": "bi-a2",
              "title": "Bicheno evening little penguin tour",
              "desc": "Guided twilight walk onto private beachfront to watch wild little penguins waddle ashore.",
              "cost": 44,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true,
              "link": "Bicheno penguin tour"
            },
            {
              "id": "bi-a3",
              "title": "Diamond Island low-tide sandbar walk",
              "desc": "Cross the exposed sandbar at low tide to explore coastal trails and granite headlands.",
              "cost": 0,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family",
                "couples",
                "mates"
              ],
              "kids": true
            }
          ],
          "food": [
            {
              "id": "bi-f1",
              "title": "Bicheno lobster roll van",
              "desc": "Freshly caught southern rock lobster rolls and chips by the gulch.",
              "cost": 32,
              "unit": "pp",
              "time": "45 min",
              "vibes": [
                "family",
                "couples",
                "mates",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "bi-f2",
              "title": "Binalong Bay cafe lunch",
              "desc": "Fish tacos, coffee and cakes right above the turquoise bay.",
              "cost": 28,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "bi-f3",
              "title": "Bicheno coastal pub and wine bar",
              "desc": "Warm up by the fire with Tasmanian steak, seafood chowder and local cider.",
              "cost": 58,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "couples",
                "mates",
                "family"
              ],
              "kids": true
            }
          ],
          "stay": [
            {
              "id": "bi-s1",
              "title": "Bicheno beachfront holiday units",
              "desc": "Spacious family units overlooking Waubs Bay with easy walk to town.",
              "cost": 195,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "family",
                "mates"
              ],
              "kids": true,
              "link": "Bicheno family accommodation"
            },
            {
              "id": "bi-s2",
              "title": "St Helens harbour motel",
              "desc": "Handy budget-friendly base right at the gateway to Bay of Fires.",
              "cost": 155,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "solo",
                "mates"
              ],
              "kids": true,
              "link": "St Helens Tasmania motel"
            },
            {
              "id": "bi-s3",
              "title": "Bay of Fires oceanfront beach house",
              "desc": "Modern coastal house with sweeping views of orange boulders and surf.",
              "cost": 430,
              "unit": "night",
              "time": "Check in 3pm",
              "vibes": [
                "couples"
              ],
              "kids": true,
              "link": "Binalong Bay luxury accommodation"
            }
          ]
        }
      ]
    },
    {
      "id": "phillip",
      "name": "Melbourne to Phillip Island & Mornington Peninsula",
      "region": "VIC",
      "theme": "peninsula",
      "blurb": "Hot springs, Sorrento bay beaches, Phillip Island penguins and coastal walks out to Wilsons Promontory.",
      "start": "Melbourne",
      "map": {
        "landPath": "M0,0 L640,0 L640,185 L575,215 L540,235 L505,210 L460,175 L390,162 L355,148 L310,160 L265,145 L210,162 L155,142 L110,120 L75,145 L0,130 Z",
        "extraLandPath": "M336,166 L398,162 L406,182 L346,188 Z",
        "waterLabel": {
          "text": "Bass Strait",
          "x": 228,
          "y": 230
        },
        "startCoord": {
          "x": 162,
          "y": 56
        }
      },
      "stops": [
        {
          "id": "mornington",
          "name": "Mornington Peninsula & Sorrento",
          "nights": 1,
          "km": 95,
          "mins": 80,
          "coord": {
            "x": 214,
            "y": 138
          },
          "morning": [
            {
              "id": "mp-m1",
              "title": "Peninsula Hot Springs morning soak",
              "desc": "Over 50 geothermal mineral pools tucked into coastal tea-tree hills.",
              "cost": 75,
              "unit": "pp",
              "time": "3 hrs",
              "vibes": [
                "couples",
                "family",
                "mates",
                "solo"
              ],
              "kids": true,
              "link": "Peninsula Hot Springs Mornington"
            },
            {
              "id": "mp-m2",
              "title": "Point Nepean National Park coastal walk",
              "desc": "Walk or hire bikes past historic forts to the dramatic tip of Port Phillip Bay.",
              "cost": 0,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "mp-m3",
              "title": "Sorrento dolphin and seal swim cruise",
              "desc": "Boat trip across Port Phillip Bay to snorkel with playful fur seals and spot dolphins.",
              "cost": 145,
              "unit": "pp",
              "time": "3.5 hrs",
              "vibes": [
                "family",
                "mates",
                "couples"
              ],
              "kids": true,
              "link": "Sorrento dolphin and seal swim"
            }
          ],
          "afternoon": [
            {
              "id": "mp-a1",
              "title": "Enchanted Adventure maze and tube slides",
              "desc": "Hedge mazes, treetop walks and giant downhill tube slides in Arthurs Seat.",
              "cost": 38,
              "unit": "pp",
              "time": "2.5 hrs",
              "vibes": [
                "family",
                "mates"
              ],
              "kids": true,
              "link": "Enchanted Adventure Arthurs Seat"
            },
            {
              "id": "mp-a2",
              "title": "Arthurs Seat Eagle gondola ride",
              "desc": "Scenic aerial gondola gliding over state park bushland with bay views.",
              "cost": 32,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true,
              "link": "Arthurs Seat Eagle tickets"
            },
            {
              "id": "mp-a3",
              "title": "Red Hill winery and farmgate trail",
              "desc": "Sample cool-climate pinot noir, local cider and strawberries in the hinterland.",
              "cost": 25,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "couples",
                "mates"
              ],
              "kids": false
            }
          ],
          "food": [
            {
              "id": "mp-f1",
              "title": "Sorrento vanilla slice and bakery",
              "desc": "Pick up a famous coastal vanilla slice and coffee on Ocean Beach Road.",
              "cost": 18,
              "unit": "pp",
              "time": "45 min",
              "vibes": [
                "family",
                "couples",
                "mates",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "mp-f2",
              "title": "Flinders pub and bistro lunch",
              "desc": "Hearty pub classics and local wines in a sunny coastal beer garden.",
              "cost": 38,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family",
                "mates",
                "couples"
              ],
              "kids": true
            },
            {
              "id": "mp-f3",
              "title": "Red Hill vineyard long lunch",
              "desc": "Seasonal peninsula tasting menu overlooking rolling vines and Western Port.",
              "cost": 90,
              "unit": "pp",
              "time": "2.5 hrs",
              "vibes": [
                "couples"
              ],
              "kids": false
            }
          ],
          "stay": [
            {
              "id": "mp-s1",
              "title": "Rye coastal holiday cabins",
              "desc": "Easy family base close to bay beaches and the hot springs.",
              "cost": 195,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "family",
                "mates"
              ],
              "kids": true,
              "link": "Rye Mornington Peninsula holiday park"
            },
            {
              "id": "mp-s2",
              "title": "Sorrento heritage motel",
              "desc": "Tidy rooms walking distance to cafes, the pier and the back beach.",
              "cost": 215,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "solo",
                "couples"
              ],
              "kids": true,
              "link": "Sorrento Victoria hotel"
            },
            {
              "id": "mp-s3",
              "title": "Red Hill luxury vineyard boutique hotel",
              "desc": "Design-led suites with infinity views over the vines.",
              "cost": 480,
              "unit": "night",
              "time": "Check in 3pm",
              "vibes": [
                "couples"
              ],
              "kids": false,
              "link": "Mornington Peninsula luxury hotel"
            }
          ]
        },
        {
          "id": "phillipisland",
          "name": "Phillip Island & Cowes",
          "nights": 2,
          "km": 115,
          "mins": 95,
          "coord": {
            "x": 368,
            "y": 174
          },
          "morning": [
            {
              "id": "pi-m1",
              "title": "Koala Conservation Reserve boardwalks",
              "desc": "Elevated treetop paths where you can spot wild koalas snoozing in eucalypt forks.",
              "cost": 16,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true,
              "link": "Phillip Island Koala Conservation Reserve"
            },
            {
              "id": "pi-m2",
              "title": "Cape Woolamai surf beach and Pinnacles",
              "desc": "Dramatic pink granite sea stacks and golden surf beach at the island's southern tip.",
              "cost": 0,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "family",
                "couples",
                "mates",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "pi-m3",
              "title": "Seal Rocks eco boat cruise",
              "desc": "Cruise out to Australia's largest fur seal colony right off the Nobbies.",
              "cost": 92,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "family",
                "couples",
                "mates"
              ],
              "kids": true,
              "link": "Phillip Island Seal Rocks cruise"
            }
          ],
          "afternoon": [
            {
              "id": "pi-a1",
              "title": "The Nobbies clifftop boardwalk",
              "desc": "Free sweeping boardwalks above booming surf, blowholes and penguin burrows.",
              "cost": 0,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "family",
                "couples",
                "mates",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "pi-a2",
              "title": "Phillip Island Penguin Parade at sunset",
              "desc": "Watch hundreds of wild little penguins waddle up Summerland Beach at dusk.",
              "cost": 34,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "family",
                "couples",
                "mates",
                "solo"
              ],
              "kids": true,
              "link": "Phillip Island Penguin Parade tickets"
            },
            {
              "id": "pi-a3",
              "title": "Phillip Island Chocolate Factory",
              "desc": "Interactive chocolate tasting rooms and giant chocolate waterfall for the kids.",
              "cost": 22,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family"
              ],
              "kids": true,
              "link": "Phillip Island Chocolate Factory"
            }
          ],
          "food": [
            {
              "id": "pi-f1",
              "title": "Cowes foreshore fish and chips",
              "desc": "Eat crispy flake and potato cakes on the grass beside the jetty.",
              "cost": 22,
              "unit": "pp",
              "time": "45 min",
              "vibes": [
                "family",
                "mates",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "pi-f2",
              "title": "Phillip Island brewery and pizza",
              "desc": "Woodfired pizzas and tasting paddles in a family-friendly beer garden.",
              "cost": 35,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family",
                "mates",
                "couples"
              ],
              "kids": true
            },
            {
              "id": "pi-f3",
              "title": "Cowes waterfront seafood bistro",
              "desc": "Bass Strait scallops, local steak and Gippsland wines overlooking the bay.",
              "cost": 68,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "couples"
              ],
              "kids": false
            }
          ],
          "stay": [
            {
              "id": "pi-s1",
              "title": "Cowes beachfront holiday park",
              "desc": "Family cabins right on the calm north-facing beach with jumping pillow.",
              "cost": 190,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "family",
                "mates"
              ],
              "kids": true,
              "link": "Cowes Phillip Island holiday park"
            },
            {
              "id": "pi-s2",
              "title": "Cowes central motel",
              "desc": "Clean budget-friendly rooms steps from Thompson Avenue shops.",
              "cost": 160,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "solo",
                "mates"
              ],
              "kids": true,
              "link": "Cowes Phillip Island motel"
            },
            {
              "id": "pi-s3",
              "title": "Phillip Island ocean-view resort suite",
              "desc": "Spacious coastal apartments overlooking Western Port Bay.",
              "cost": 375,
              "unit": "night",
              "time": "Check in 3pm",
              "vibes": [
                "couples",
                "family"
              ],
              "kids": true,
              "link": "Phillip Island luxury accommodation"
            }
          ]
        },
        {
          "id": "sanremo",
          "name": "San Remo & Churchill Island",
          "nights": 1,
          "km": 25,
          "mins": 25,
          "coord": {
            "x": 452,
            "y": 150
          },
          "morning": [
            {
              "id": "sr-m1",
              "title": "Churchill Island Heritage Farm",
              "desc": "Historic homestead with sheep shearing, whip cracking, working dogs and bay walking loop.",
              "cost": 16,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true,
              "link": "Churchill Island Heritage Farm tickets"
            },
            {
              "id": "sr-m2",
              "title": "San Remo midday pelican feeding",
              "desc": "Free daily spectacle on the foreshore as huge wild pelicans gather beside the jetty.",
              "cost": 0,
              "unit": "pp",
              "time": "45 min",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "sr-m3",
              "title": "George Bass Coastal Walk",
              "desc": "Scenic clifftop trail winding south from San Remo towards Kilcunda's trestle bridge.",
              "cost": 0,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "couples",
                "mates",
                "solo"
              ],
              "kids": true
            }
          ],
          "afternoon": [
            {
              "id": "sr-a1",
              "title": "Kilcunda trestle bridge and beach",
              "desc": "Photo stop at the historic timber rail bridge over Bourne Creek and wide surf beach.",
              "cost": 0,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family",
                "couples",
                "mates",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "sr-a2",
              "title": "Maru Koala and Animal Park",
              "desc": "Hand-feed albino kangaroos and play a round of pirate mini golf.",
              "cost": 32,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "family"
              ],
              "kids": true,
              "link": "Maru Koala and Animal Park"
            },
            {
              "id": "sr-a3",
              "title": "Cape Paterson rock pools and bay",
              "desc": "Explore tidal rock pools carved into dark basalt along the Bunurong coast.",
              "cost": 0,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true
            }
          ],
          "food": [
            {
              "id": "sr-f1",
              "title": "San Remo Fishermen's Co-op",
              "desc": "Buy straight-off-the-boat flake, prawns and chips at the pier.",
              "cost": 24,
              "unit": "pp",
              "time": "45 min",
              "vibes": [
                "family",
                "couples",
                "mates",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "sr-f2",
              "title": "San Remo foreshore cafe",
              "desc": "Great coffee, smashed avo and cakes looking across the bridge to Phillip Island.",
              "cost": 25,
              "unit": "pp",
              "time": "1 hr",
              "vibes": [
                "couples",
                "solo",
                "family"
              ],
              "kids": true
            },
            {
              "id": "sr-f3",
              "title": "Waterfront hotel pub dinner",
              "desc": "Generous parmas, local seafood and sunset views over the channel.",
              "cost": 44,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family",
                "mates",
                "couples"
              ],
              "kids": true
            }
          ],
          "stay": [
            {
              "id": "sr-s1",
              "title": "San Remo foreshore motel",
              "desc": "Handy family rooms right by the bridge, jetty and cafes.",
              "cost": 185,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "family",
                "mates"
              ],
              "kids": true,
              "link": "San Remo Victoria motel"
            },
            {
              "id": "sr-s2",
              "title": "Kilcunda oceanfront cabins",
              "desc": "Simple coastal cabins right beside the Bass Coast rail trail.",
              "cost": 165,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "solo",
                "mates"
              ],
              "kids": true,
              "link": "Kilcunda accommodation"
            },
            {
              "id": "sr-s3",
              "title": "San Remo bay-view coastal villa",
              "desc": "Modern light-filled coastal retreat overlooking Western Port.",
              "cost": 360,
              "unit": "night",
              "time": "Check in 3pm",
              "vibes": [
                "couples"
              ],
              "kids": true,
              "link": "San Remo luxury accommodation"
            }
          ]
        },
        {
          "id": "wilsons",
          "name": "Inverloch & Wilsons Promontory",
          "nights": 1,
          "km": 110,
          "mins": 95,
          "coord": {
            "x": 566,
            "y": 222
          },
          "morning": [
            {
              "id": "wp-m1",
              "title": "Squeaky Beach quartz sand walk",
              "desc": "Walk across pure white silica sand that genuinely squeaks underfoot beside orange granite boulders.",
              "cost": 0,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family",
                "couples",
                "mates",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "wp-m2",
              "title": "Mount Oberon summit hike",
              "desc": "Rewarding 3.4 km uphill track to 360-degree views over Tidal River and offshore islands.",
              "cost": 0,
              "unit": "pp",
              "time": "2.5 hrs",
              "vibes": [
                "couples",
                "mates",
                "solo"
              ],
              "kids": false
            },
            {
              "id": "wp-m3",
              "title": "Wilsons Prom amphibious wilderness cruise",
              "desc": "Yellow boat cruise from Norman Beach out to Skull Rock and fur seal colonies.",
              "cost": 145,
              "unit": "pp",
              "time": "2.5 hrs",
              "vibes": [
                "family",
                "couples",
                "mates"
              ],
              "kids": true,
              "link": "Wilsons Promontory wilderness cruise"
            }
          ],
          "afternoon": [
            {
              "id": "wp-a1",
              "title": "Tidal River and Norman Beach swim",
              "desc": "Shallow tea-tree river estuary perfect for kids right next to a sweeping surf beach.",
              "cost": 0,
              "unit": "pp",
              "time": "2 hrs",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "wp-a2",
              "title": "Prom Wildlife Walk dusk loop",
              "desc": "Easy grassy circuit near the park entrance to spot emus, kangaroos and wombats at dusk.",
              "cost": 0,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family",
                "couples",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "wp-a3",
              "title": "Inverloch Anderson Inlet paddle",
              "desc": "Hire stand-up paddleboards or kayaks on calm turquoise inlet water.",
              "cost": 40,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family",
                "mates",
                "couples"
              ],
              "kids": true,
              "link": "Inverloch kayak hire"
            }
          ],
          "food": [
            {
              "id": "wp-f1",
              "title": "Inverloch bakery and coffee",
              "desc": "Grab hot pies, sandwiches and coffee before heading into the national park.",
              "cost": 18,
              "unit": "pp",
              "time": "45 min",
              "vibes": [
                "family",
                "mates",
                "solo"
              ],
              "kids": true
            },
            {
              "id": "wp-f2",
              "title": "Fish Creek pub lunch",
              "desc": "Iconic Art Deco country pub on the way to the Prom with great burgers and parmas.",
              "cost": 34,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "family",
                "mates",
                "couples"
              ],
              "kids": true
            },
            {
              "id": "wp-f3",
              "title": "Inverloch coastal bistro dinner",
              "desc": "South Gippsland beef, local seafood and regional wines in town.",
              "cost": 64,
              "unit": "pp",
              "time": "1.5 hrs",
              "vibes": [
                "couples"
              ],
              "kids": false
            }
          ],
          "stay": [
            {
              "id": "wp-s1",
              "title": "Inverloch family resort holiday park",
              "desc": "Cabins with indoor heated pool close to the inlet and beaches.",
              "cost": 195,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "family",
                "mates"
              ],
              "kids": true,
              "link": "Inverloch holiday park"
            },
            {
              "id": "wp-s2",
              "title": "Foster country motel",
              "desc": "Quiet budget-friendly gateway stay 25 minutes from the Prom entrance.",
              "cost": 150,
              "unit": "night",
              "time": "Check in 2pm",
              "vibes": [
                "solo",
                "mates"
              ],
              "kids": true,
              "link": "Foster Victoria motel"
            },
            {
              "id": "wp-s3",
              "title": "Waratah Bay coastal eco cabins",
              "desc": "Secluded luxury cabins with ocean views overlooking the Promontory.",
              "cost": 420,
              "unit": "night",
              "time": "Check in 3pm",
              "vibes": [
                "couples"
              ],
              "kids": false,
              "link": "Wilsons Promontory luxury cabins"
            }
          ]
        }
      ]
    }
  ]
};
