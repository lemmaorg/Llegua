const LIBRARY = [
 {
  "id": "alapin",
  "name": "Alapin Sicilian (2.c3)",
  "side": "w",
  "group": "White, 1.e4",
  "intro": "Against 1...c5 you play 2.c3 to build a full pawn center with d4. Much less theory than the Open Sicilian and a clear plan: if Black takes on d4 you take back with a pawn. Covers 2...d5, 2...Nf6, 2...e6, 2...d6 and 2...Nc6.",
  "root": {
   "m": "e4",
   "why": "Takes the center and opens lines for the queen and the light-squared bishop.",
   "r": [
    {
     "m": "c5",
     "w": 100,
     "why": "The Sicilian: Black fights for d4 from the side.",
     "n": {
      "m": "c3",
      "why": "The Alapin: you prepare d4 and recapture with a pawn.",
      "r": [
       {
        "m": "d5",
        "w": 35,
        "why": "Black hits e4 at once.",
        "n": {
         "m": "exd5",
         "why": "Take.",
         "r": [
          {
           "m": "Qxd5",
           "w": 100,
           "why": "Black recaptures with the queen. Your c3 pawn keeps your knight off c3 for now.",
           "n": {
            "m": "d4",
            "why": "Takes the center.",
            "r": [
             {
              "m": "Nf6",
              "w": 45,
              "why": "Black develops.",
              "n": {
               "m": "Nf3",
               "why": "Develops.",
               "r": [
                {
                 "m": "Bg4",
                 "w": 40,
                 "why": "Black pins your knight.",
                 "n": {
                  "m": "Be2",
                  "why": "Unpins.",
                  "r": [
                   {
                    "m": "e6",
                    "w": 100,
                    "why": "Black opens the f8 bishop.",
                    "n": {
                     "m": "O-O",
                     "why": "Castle. c4 or h3 come next.",
                     "r": []
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "e6",
                 "w": 60,
                 "why": "Black opens the f8 bishop.",
                 "n": {
                  "m": "Be2",
                  "why": "Develops and gets ready to castle.",
                  "r": [
                   {
                    "m": "Nc6",
                    "w": 100,
                    "why": "Black develops and presses d4.",
                    "n": {
                     "m": "O-O",
                     "why": "Castle.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "Nc6",
              "w": 35,
              "why": "Black develops and presses d4.",
              "n": {
               "m": "Nf3",
               "why": "Develops and guards d4.",
               "r": [
                {
                 "m": "Bg4",
                 "w": 100,
                 "why": "Black pins your knight.",
                 "n": {
                  "m": "Be2",
                  "why": "Unpins.",
                  "r": [
                   {
                    "m": "cxd4",
                    "w": 100,
                    "why": "Black takes.",
                    "n": {
                     "m": "cxd4",
                     "why": "Recapture with the pawn.",
                     "r": [
                      {
                       "m": "e6",
                       "w": 100,
                       "why": "Black opens the f8 bishop.",
                       "n": {
                        "m": "Nc3",
                        "why": "Develops with tempo on the queen.",
                        "r": []
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "cxd4",
              "w": 20,
              "why": "Black takes first.",
              "n": {
               "m": "cxd4",
               "why": "Recapture with the pawn.",
               "r": [
                {
                 "m": "Nc6",
                 "w": 100,
                 "why": "Black develops and presses d4.",
                 "n": {
                  "m": "Nf3",
                  "why": "Develops and guards d4.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "Nf6",
        "w": 35,
        "why": "Black hits e4.",
        "n": {
         "m": "e5",
         "why": "Kicks the knight.",
         "r": [
          {
           "m": "Nd5",
           "w": 100,
           "why": "The knight finds d5.",
           "n": {
            "m": "d4",
            "why": "Takes the center.",
            "r": [
             {
              "m": "cxd4",
              "w": 70,
              "why": "Black takes.",
              "n": {
               "m": "Nf3",
               "why": "Develops. You can take back on d4 with the pawn next.",
               "r": [
                {
                 "m": "Nc6",
                 "w": 50,
                 "why": "Black develops.",
                 "n": {
                  "m": "Bc4",
                  "why": "Hits the d5 knight.",
                  "r": [
                   {
                    "m": "Nb6",
                    "w": 100,
                    "why": "The knight retreats.",
                    "n": {
                     "m": "Bb3",
                     "why": "Keeps the bishop on the a2-g8 diagonal.",
                     "r": []
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "e6",
                 "w": 35,
                 "why": "Black opens the f8 bishop.",
                 "n": {
                  "m": "cxd4",
                  "why": "Recapture with the pawn. You have a big center.",
                  "r": []
                 }
                },
                {
                 "m": "d6",
                 "w": 15,
                 "why": "Black hits e5.",
                 "n": {
                  "m": "Bc4",
                  "why": "Hits the d5 knight.",
                  "r": []
                 }
                }
               ]
              }
             },
             {
              "m": "d6",
              "w": 30,
              "why": "Black hits e5 first.",
              "n": {
               "m": "Nf3",
               "why": "Develops and guards e5.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "e6",
        "w": 15,
        "why": "Black prepares ...d5.",
        "n": {
         "m": "d4",
         "why": "Takes the center.",
         "r": [
          {
           "m": "d5",
           "w": 100,
           "why": "Black hits e4.",
           "n": {
            "m": "e5",
            "why": "Gains space, as in the French Advance.",
            "r": [
             {
              "m": "Nc6",
              "w": 100,
              "why": "Black presses d4.",
              "n": {
               "m": "Nf3",
               "why": "Guards d4.",
               "r": [
                {
                 "m": "Qb6",
                 "w": 100,
                 "why": "Black piles up on d4.",
                 "n": {
                  "m": "a3",
                  "why": "Prepares b4, gaining queenside space.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "d6",
        "w": 10,
        "why": "Black keeps it quiet.",
        "n": {
         "m": "d4",
         "why": "Takes the center.",
         "r": [
          {
           "m": "Nf6",
           "w": 100,
           "why": "Black hits e4.",
           "n": {
            "m": "Bd3",
            "why": "Guards e4 and develops.",
            "r": []
           }
          }
         ]
        }
       },
       {
        "m": "Nc6",
        "w": 5,
        "why": "Black develops.",
        "n": {
         "m": "d4",
         "why": "Takes the center.",
         "r": [
          {
           "m": "d5",
           "w": 60,
           "why": "Black hits e4.",
           "n": {
            "m": "exd5",
            "why": "Take.",
            "r": [
             {
              "m": "Qxd5",
              "w": 100,
              "why": "Black recaptures.",
              "n": {
               "m": "Nf3",
               "why": "Develops and guards d4.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "cxd4",
           "w": 40,
           "why": "Black takes.",
           "n": {
            "m": "cxd4",
            "why": "Recapture with the pawn.",
            "r": [
             {
              "m": "d5",
              "w": 100,
              "why": "Black hits e4.",
              "n": {
               "m": "exd5",
               "why": "Take.",
               "r": [
                {
                 "m": "Qxd5",
                 "w": 100,
                 "why": "Black recaptures.",
                 "n": {
                  "m": "Nf3",
                  "why": "Develops and guards d4.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       }
      ]
     }
    }
   ]
  }
 },
 {
  "id": "italian",
  "name": "Italian Game",
  "side": "w",
  "group": "White, 1.e4",
  "intro": "You develop fast and aim the bishop at f7, the square only Black's king defends. The calm c3 and d3 setup keeps the center solid and leads to a long maneuvering game. Against 3...Nf6 you stay calm with d3 too, so one plan covers both. Short answers to 2...d6 and 2...Nf6 are included.",
  "root": {
   "m": "e4",
   "why": "Takes the center and opens lines for the queen and the light-squared bishop.",
   "r": [
    {
     "m": "e5",
     "w": 100,
     "why": "Black claims an equal share of the center.",
     "n": {
      "m": "Nf3",
      "why": "Develops toward the center and attacks e5 at once.",
      "r": [
       {
        "m": "Nc6",
        "w": 85,
        "why": "Defends e5 while developing a piece.",
        "n": {
         "m": "Bc4",
         "why": "The Italian bishop: it aims at f7, the square only Black's king defends.",
         "r": [
          {
           "m": "Bc5",
           "w": 55,
           "why": "The Giuoco Piano. Black mirrors the idea and aims the bishop at f2.",
           "n": {
            "m": "c3",
            "why": "Takes d4 away from Black's knight and prepares d4 later.",
            "r": [
             {
              "m": "Nf6",
              "w": 100,
              "why": "Develops and hits e4.",
              "n": {
               "m": "d3",
               "why": "Calm and solid: defends e4 and opens the c1 bishop. This quiet setup is the modern main line.",
               "r": [
                {
                 "m": "d6",
                 "w": 55,
                 "why": "Black copies the solid setup and opens the c8 bishop.",
                 "n": {
                  "m": "O-O",
                  "why": "Castle, so your king is safe before the center opens.",
                  "r": [
                   {
                    "m": "O-O",
                    "w": 70,
                    "why": "Black castles too.",
                    "n": {
                     "m": "Re1",
                     "why": "The rook backs up e4 and supports a d4 push later.",
                     "r": [
                      {
                       "m": "a6",
                       "w": 100,
                       "why": "Makes room for ...Ba7, where your pawn pushes can't hit the bishop.",
                       "n": {
                        "m": "Bb3",
                        "why": "Steps back before ...b5 or ...Na5 can chase it, still aiming at f7.",
                        "r": [
                         {
                          "m": "Ba7",
                          "w": 100,
                          "why": "The bishop tucks itself away.",
                          "n": {
                           "m": "h3",
                           "why": "Stops ...Bg4 and ...Ng4, so the f3 knight stays free and f2 stays safe.",
                           "r": []
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   },
                   {
                    "m": "a6",
                    "w": 30,
                    "why": "Black keeps the king in the center a little longer and prepares ...Ba7.",
                    "n": {
                     "m": "a4",
                     "why": "Takes queenside space, so ...b5 can't come with gain of time.",
                     "r": []
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "a6",
                 "w": 25,
                 "why": "Black makes room for ...Ba7 first.",
                 "n": {
                  "m": "O-O",
                  "why": "Castle before the center opens.",
                  "r": [
                   {
                    "m": "d6",
                    "w": 100,
                    "why": "Black supports e5 and opens the c8 bishop.",
                    "n": {
                     "m": "a4",
                     "why": "Takes queenside space, so ...b5 is harder to play.",
                     "r": []
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "d5",
                 "w": 20,
                 "why": "Black strikes in the center at once.",
                 "n": {
                  "m": "exd5",
                  "why": "Take, so Black doesn't get a big pawn center.",
                  "r": [
                   {
                    "m": "Nxd5",
                    "w": 100,
                    "why": "Black recaptures with the knight.",
                    "n": {
                     "m": "Qb3",
                     "why": "Puts the queen behind the bishop, aimed at d5 and f7, and adds pressure on b7. Black has to spend time defending.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "Nf6",
           "w": 45,
           "why": "The Two Knights Defense: Black counterattacks e4.",
           "n": {
            "m": "d3",
            "why": "Defends e4 calmly. You skip the sharp Ng5 lines and keep the same quiet plan.",
            "r": [
             {
              "m": "Bc5",
              "w": 45,
              "why": "Black goes back to a Giuoco Piano setup.",
              "n": {
               "m": "c3",
               "why": "Prepares d4 and gives your bishop a retreat on c2 later.",
               "r": [
                {
                 "m": "d6",
                 "w": 60,
                 "why": "Solid support for e5.",
                 "n": {
                  "m": "O-O",
                  "why": "Castle.",
                  "r": [
                   {
                    "m": "O-O",
                    "w": 100,
                    "why": "Black castles too.",
                    "n": {
                     "m": "Re1",
                     "why": "Backs up e4 and prepares Nbd2-f1-g3, the classic regrouping.",
                     "r": []
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "O-O",
                 "w": 40,
                 "why": "Black castles first.",
                 "n": {
                  "m": "O-O",
                  "why": "Castle.",
                  "r": [
                   {
                    "m": "d6",
                    "w": 100,
                    "why": "Black supports e5.",
                    "n": {
                     "m": "Re1",
                     "why": "Backs up e4 and gets ready to regroup the b1 knight.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "Be7",
              "w": 40,
              "why": "A quieter setup.",
              "n": {
               "m": "O-O",
               "why": "Castle.",
               "r": [
                {
                 "m": "O-O",
                 "w": 70,
                 "why": "Black castles.",
                 "n": {
                  "m": "Re1",
                  "why": "Backs up e4.",
                  "r": [
                   {
                    "m": "d6",
                    "w": 100,
                    "why": "Black supports e5.",
                    "n": {
                     "m": "c3",
                     "why": "Prepares d4 and gives your bishop a retreat on c2.",
                     "r": []
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "d6",
                 "w": 30,
                 "why": "Black supports e5 first.",
                 "n": {
                  "m": "Re1",
                  "why": "Backs up e4. c3 and Nbd2 come next.",
                  "r": []
                 }
                }
               ]
              }
             },
             {
              "m": "h6",
              "w": 15,
              "why": "Black rules out Bg5 and Ng5 before anything else.",
              "n": {
               "m": "O-O",
               "why": "Castle.",
               "r": [
                {
                 "m": "d6",
                 "w": 100,
                 "why": "Black supports e5.",
                 "n": {
                  "m": "c3",
                  "why": "Prepares d4 and gives your bishop a retreat on c2.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "d6",
        "w": 8,
        "why": "The Philidor Defense: solid, but a little passive.",
        "n": {
         "m": "d4",
         "why": "Take the center while Black's setup is cramped.",
         "r": [
          {
           "m": "exd4",
           "w": 40,
           "why": "Black gives up the center.",
           "n": {
            "m": "Nxd4",
            "why": "Recapture. You have more space and easy development.",
            "r": [
             {
              "m": "Nf6",
              "w": 100,
              "why": "Develops and hits e4.",
              "n": {
               "m": "Nc3",
               "why": "Defends e4 and develops. Bf4 or Be3 and long or short castling follow.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "Nf6",
           "w": 60,
           "why": "Black hits e4 and keeps the pawn on e5.",
           "n": {
            "m": "Nc3",
            "why": "Defends e4 and develops.",
            "r": [
             {
              "m": "Nbd7",
              "w": 100,
              "why": "Black's knight supports e5. This setup is called the Lion.",
              "n": {
               "m": "Bc4",
               "why": "Aims at f7. Black has to watch for Bxf7+ and Ng5 tricks.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "Nf6",
        "w": 7,
        "why": "The Petroff Defense: Black counterattacks e4 instead of defending e5.",
        "n": {
         "m": "Nxe5",
         "why": "Take the pawn. Black has to win it back carefully.",
         "r": [
          {
           "m": "d6",
           "w": 100,
           "why": "The right order: kick the knight first, then take on e4.",
           "n": {
            "m": "Nf3",
            "why": "The knight goes back to f3.",
            "r": [
             {
              "m": "Nxe4",
              "w": 100,
              "why": "Black wins the pawn back.",
              "n": {
               "m": "d4",
               "why": "Takes the center. Bd3 and castling come next.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       }
      ]
     }
    }
   ]
  }
 },
 {
  "id": "kingsgambit",
  "name": "King's Gambit",
  "side": "w",
  "group": "White, 1.e4",
  "intro": "Against 1...e5 you offer the f-pawn at once to open the f-file and build a big center with d4. The most romantic opening in chess: sharp, tactical, and unfamiliar to most opponents. Covers the accepted lines, the Falkbeer (2...d5) and 2...Bc5.",
  "root": {
   "m": "e4",
   "why": "Takes the center and opens lines for the queen and the light-squared bishop.",
   "r": [
    {
     "m": "e5",
     "w": 100,
     "why": "Black claims an equal share of the center.",
     "n": {
      "m": "f4",
      "why": "The King's Gambit: you offer a pawn to pull Black's e-pawn away from the center.",
      "r": [
       {
        "m": "exf4",
        "w": 55,
        "why": "Black accepts the pawn.",
        "n": {
         "m": "Nf3",
         "why": "Develops and stops ...Qh4+.",
         "r": [
          {
           "m": "g5",
           "w": 35,
           "why": "Black defends the extra pawn with the g-pawn.",
           "n": {
            "m": "h4",
            "why": "Hits the g5 pawn at once, before Black can support it with ...Bg7 and ...h6.",
            "r": [
             {
              "m": "g4",
              "w": 100,
              "why": "Black pushes past.",
              "n": {
               "m": "Ne5",
               "why": "The Kieseritzky: the knight jumps to a strong central square.",
               "r": [
                {
                 "m": "Nf6",
                 "w": 50,
                 "why": "Black develops and hits e4.",
                 "n": {
                  "m": "d4",
                  "why": "Takes the center.",
                  "r": [
                   {
                    "m": "d6",
                    "w": 100,
                    "why": "Black kicks the knight.",
                    "n": {
                     "m": "Nd3",
                     "why": "The knight retreats but hits f4.",
                     "r": [
                      {
                       "m": "Nxe4",
                       "w": 100,
                       "why": "Black takes a central pawn.",
                       "n": {
                        "m": "Bxf4",
                        "why": "You win your pawn back with active pieces and open lines.",
                        "r": []
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "d6",
                 "w": 30,
                 "why": "Black kicks the knight at once.",
                 "n": {
                  "m": "Nxg4",
                  "why": "Take the pawn. You have your material back and a strong center.",
                  "r": []
                 }
                },
                {
                 "m": "Bg7",
                 "w": 20,
                 "why": "Black develops and eyes the e5 knight.",
                 "n": {
                  "m": "d4",
                  "why": "Supports the knight and takes the center.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "d6",
           "w": 25,
           "why": "Black guards e5 and keeps the extra pawn for now.",
           "n": {
            "m": "d4",
            "why": "Takes the center. Bxf4 comes soon.",
            "r": [
             {
              "m": "g5",
              "w": 50,
              "why": "Black holds the f4 pawn.",
              "n": {
               "m": "h4",
               "why": "Hits the chain at once.",
               "r": [
                {
                 "m": "g4",
                 "w": 100,
                 "why": "Black pushes past.",
                 "n": {
                  "m": "Ng1",
                  "why": "The knight steps back. Nxf3 is coming and Black's kingside is loose.",
                  "r": []
                 }
                }
               ]
              }
             },
             {
              "m": "Nf6",
              "w": 50,
              "why": "Black develops and hits e4.",
              "n": {
               "m": "Nc3",
               "why": "Guards e4 and develops.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "Nf6",
           "w": 25,
           "why": "Black develops and hits e4.",
           "n": {
            "m": "e5",
            "why": "Kicks the knight.",
            "r": [
             {
              "m": "Nh5",
              "w": 100,
              "why": "The knight guards the f4 pawn from the edge.",
              "n": {
               "m": "d4",
               "why": "Takes the center. Your pieces develop fast while the h5 knight is offside.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "d5",
           "w": 15,
           "why": "Black gives back a pawn to free the game.",
           "n": {
            "m": "exd5",
            "why": "Take.",
            "r": [
             {
              "m": "Nf6",
              "w": 100,
              "why": "Black develops and hits d5.",
              "n": {
               "m": "Nc3",
               "why": "Guards d5 and develops.",
               "r": [
                {
                 "m": "Nxd5",
                 "w": 100,
                 "why": "Black takes back.",
                 "n": {
                  "m": "Nxd5",
                  "why": "Trade knights.",
                  "r": [
                   {
                    "m": "Qxd5",
                    "w": 100,
                    "why": "Black recaptures with the queen.",
                    "n": {
                     "m": "d4",
                     "why": "Takes the center. Bxf4 wins the pawn back.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "Bc5",
        "w": 20,
        "why": "Black declines and aims the bishop at g1, so you can't castle easily.",
        "n": {
         "m": "Nf3",
         "why": "Develops and stops ...Qh4+.",
         "r": [
          {
           "m": "d6",
           "w": 100,
           "why": "Black supports e5.",
           "n": {
            "m": "c3",
            "why": "Prepares d4 to kick the c5 bishop.",
            "r": [
             {
              "m": "Nf6",
              "w": 60,
              "why": "Black develops and hits e4.",
              "n": {
               "m": "fxe5",
               "why": "Opens the f-file.",
               "r": [
                {
                 "m": "dxe5",
                 "w": 100,
                 "why": "Black recaptures.",
                 "n": {
                  "m": "Nxe5",
                  "why": "Takes the pawn. If ...Qe7, d4 keeps it.",
                  "r": []
                 }
                }
               ]
              }
             },
             {
              "m": "Bg4",
              "w": 40,
              "why": "Black pins the f3 knight.",
              "n": {
               "m": "fxe5",
               "why": "Opens the f-file.",
               "r": [
                {
                 "m": "dxe5",
                 "w": 100,
                 "why": "Black recaptures.",
                 "n": {
                  "m": "Qa4+",
                  "why": "Checks, then picks up the g4 bishop or the e5 pawn.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "d5",
        "w": 20,
        "why": "The Falkbeer: Black counterattacks in the center.",
        "n": {
         "m": "exd5",
         "why": "Take.",
         "r": [
          {
           "m": "exf4",
           "w": 50,
           "why": "Black takes on f4 too.",
           "n": {
            "m": "Nf3",
            "why": "Develops and stops ...Qh4+. You can win the f4 pawn back later.",
            "r": []
           }
          },
          {
           "m": "e4",
           "w": 30,
           "why": "Black pushes past, cramping you.",
           "n": {
            "m": "d3",
            "why": "Breaks up the e4 pawn at once.",
            "r": []
           }
          },
          {
           "m": "c6",
           "w": 20,
           "why": "Black offers a pawn to open lines.",
           "n": {
            "m": "Nc3",
            "why": "Develops and keeps the extra pawn for now.",
            "r": []
           }
          }
         ]
        }
       },
       {
        "m": "d6",
        "w": 5,
        "why": "Black declines with a solid move.",
        "n": {
         "m": "Nf3",
         "why": "Develops. You keep the f-file pressure.",
         "r": []
        }
       }
      ]
     }
    }
   ]
  }
 },
 {
  "id": "opensicilian",
  "name": "Open Sicilian",
  "side": "w",
  "group": "White, 1.e4",
  "intro": "Against 1...c5 you play 2.Nf3 and 3.d4, opening the center for your pieces. You get a lead in development and attacking chances, often with Be3, f3, Qd2 and long castling. Covers 2...d6 (Najdorf, Dragon, Classical, Scheveningen), 2...Nc6 and 2...e6.",
  "root": {
   "m": "e4",
   "why": "Takes the center and opens lines for the queen and the light-squared bishop.",
   "r": [
    {
     "m": "c5",
     "w": 100,
     "why": "The Sicilian: Black fights for d4 from the side.",
     "n": {
      "m": "Nf3",
      "why": "Develops and prepares d4.",
      "r": [
       {
        "m": "d6",
        "w": 45,
        "why": "Black covers e5 and opens the c8 bishop.",
        "n": {
         "m": "d4",
         "why": "Opens the center for your pieces.",
         "r": [
          {
           "m": "cxd4",
           "w": 100,
           "why": "Black takes.",
           "n": {
            "m": "Nxd4",
            "why": "Recapture. Your knight is strong in the center.",
            "r": [
             {
              "m": "Nf6",
              "w": 100,
              "why": "Black develops and hits e4.",
              "n": {
               "m": "Nc3",
               "why": "Guards e4 and develops.",
               "r": [
                {
                 "m": "a6",
                 "w": 45,
                 "why": "The Najdorf: Black keeps your pieces off b5.",
                 "n": {
                  "m": "Be3",
                  "why": "The English Attack: f3, Qd2 and long castling come next.",
                  "r": [
                   {
                    "m": "e5",
                    "w": 60,
                    "why": "Black kicks your knight.",
                    "n": {
                     "m": "Nb3",
                     "why": "The knight retreats but stays useful.",
                     "r": [
                      {
                       "m": "Be6",
                       "w": 100,
                       "why": "Black covers d5.",
                       "n": {
                        "m": "f3",
                        "why": "Guards e4 and prepares g4 and Qd2.",
                        "r": []
                       }
                      }
                     ]
                    }
                   },
                   {
                    "m": "e6",
                    "w": 25,
                    "why": "Black keeps a compact pawn wall.",
                    "n": {
                     "m": "f3",
                     "why": "Guards e4. Qd2, g4 and long castling come next.",
                     "r": []
                    }
                   },
                   {
                    "m": "Ng4",
                    "w": 15,
                    "why": "Black hits your bishop.",
                    "n": {
                     "m": "Bg5",
                     "why": "The bishop steps away with tempo against Black's queen.",
                     "r": []
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "g6",
                 "w": 25,
                 "why": "The Dragon: Black fianchettoes.",
                 "n": {
                  "m": "Be3",
                  "why": "The Yugoslav Attack starts here.",
                  "r": [
                   {
                    "m": "Bg7",
                    "w": 100,
                    "why": "Black develops.",
                    "n": {
                     "m": "f3",
                     "why": "Guards e4 and stops ...Ng4.",
                     "r": [
                      {
                       "m": "O-O",
                       "w": 60,
                       "why": "Black castles.",
                       "n": {
                        "m": "Qd2",
                        "why": "Prepares Bh6 to trade Black's best bishop.",
                        "r": [
                         {
                          "m": "Nc6",
                          "w": 100,
                          "why": "Black develops.",
                          "n": {
                           "m": "Bc4",
                           "why": "The bishop aims at f7 and stops ...d5.",
                           "r": []
                          }
                         }
                        ]
                       }
                      },
                      {
                       "m": "Nc6",
                       "w": 40,
                       "why": "Black develops first.",
                       "n": {
                        "m": "Qd2",
                        "why": "Prepares Bh6 and long castling.",
                        "r": [
                         {
                          "m": "O-O",
                          "w": 100,
                          "why": "Black castles.",
                          "n": {
                           "m": "Bc4",
                           "why": "The bishop aims at f7 and stops ...d5.",
                           "r": []
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "Nc6",
                 "w": 15,
                 "why": "The Classical: Black develops.",
                 "n": {
                  "m": "Bg5",
                  "why": "The Richter-Rauzer: you pin the f6 knight.",
                  "r": [
                   {
                    "m": "e6",
                    "w": 100,
                    "why": "Black guards d5.",
                    "n": {
                     "m": "Qd2",
                     "why": "Prepares long castling.",
                     "r": []
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "e6",
                 "w": 15,
                 "why": "The Scheveningen: Black keeps a small center.",
                 "n": {
                  "m": "g4",
                  "why": "The Keres Attack: kick the f6 knight before Black castles.",
                  "r": [
                   {
                    "m": "h6",
                    "w": 100,
                    "why": "Black stops g5.",
                    "n": {
                     "m": "h4",
                     "why": "Prepares g5 anyway.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "Nc6",
        "w": 30,
        "why": "Black develops and covers d4.",
        "n": {
         "m": "d4",
         "why": "Opens the center.",
         "r": [
          {
           "m": "cxd4",
           "w": 100,
           "why": "Black takes.",
           "n": {
            "m": "Nxd4",
            "why": "Recapture.",
            "r": [
             {
              "m": "Nf6",
              "w": 45,
              "why": "Black develops and hits e4.",
              "n": {
               "m": "Nc3",
               "why": "Guards e4.",
               "r": [
                {
                 "m": "e5",
                 "w": 60,
                 "why": "The Sveshnikov: Black kicks your knight.",
                 "n": {
                  "m": "Ndb5",
                  "why": "Heads for d6 and puts pressure on d6.",
                  "r": [
                   {
                    "m": "d6",
                    "w": 100,
                    "why": "Black covers d6.",
                    "n": {
                     "m": "Bg5",
                     "why": "Pins the knight and fights for d5.",
                     "r": [
                      {
                       "m": "a6",
                       "w": 100,
                       "why": "Black kicks your b5 knight.",
                       "n": {
                        "m": "Na3",
                        "why": "The knight retreats, heading for c4 or c2.",
                        "r": [
                         {
                          "m": "b5",
                          "w": 100,
                          "why": "Black keeps your knight out of c4.",
                          "n": {
                           "m": "Nd5",
                           "why": "Takes the hole on d5.",
                           "r": []
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "d6",
                 "w": 40,
                 "why": "Black develops with the Classical.",
                 "n": {
                  "m": "Bg5",
                  "why": "The Richter-Rauzer pin.",
                  "r": []
                 }
                }
               ]
              }
             },
             {
              "m": "g6",
              "w": 20,
              "why": "The Accelerated Dragon.",
              "n": {
               "m": "c4",
               "why": "The Maroczy Bind: c4 and e4 clamp d5.",
               "r": [
                {
                 "m": "Bg7",
                 "w": 100,
                 "why": "Black develops.",
                 "n": {
                  "m": "Be3",
                  "why": "Develops and protects d4.",
                  "r": [
                   {
                    "m": "Nf6",
                    "w": 100,
                    "why": "Black develops.",
                    "n": {
                     "m": "Nc3",
                     "why": "Guards e4 and d5.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "e6",
              "w": 25,
              "why": "The Taimanov: Black keeps it flexible.",
              "n": {
               "m": "Nc3",
               "why": "Develops.",
               "r": [
                {
                 "m": "Qc7",
                 "w": 100,
                 "why": "Black's queen eyes e5 and h2.",
                 "n": {
                  "m": "Be3",
                  "why": "Develops.",
                  "r": [
                   {
                    "m": "a6",
                    "w": 100,
                    "why": "Black keeps your pieces off b5.",
                    "n": {
                     "m": "Qd2",
                     "why": "Prepares long castling.",
                     "r": [
                      {
                       "m": "Nf6",
                       "w": 100,
                       "why": "Black develops.",
                       "n": {
                        "m": "O-O-O",
                        "why": "Castle long. Your king is safe and your rooks face the center.",
                        "r": []
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "e5",
              "w": 10,
              "why": "The Kalashnikov: Black kicks the knight at once.",
              "n": {
               "m": "Nb5",
               "why": "Heads for d6.",
               "r": [
                {
                 "m": "d6",
                 "w": 100,
                 "why": "Black covers d6.",
                 "n": {
                  "m": "N1c3",
                  "why": "Develops. Nd5 and a later a4 or c4 keep the bind.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "e6",
        "w": 25,
        "why": "Black opens the f8 bishop.",
        "n": {
         "m": "d4",
         "why": "Opens the center.",
         "r": [
          {
           "m": "cxd4",
           "w": 100,
           "why": "Black takes.",
           "n": {
            "m": "Nxd4",
            "why": "Recapture.",
            "r": [
             {
              "m": "a6",
              "w": 40,
              "why": "The Kan: Black keeps your pieces off b5.",
              "n": {
               "m": "Bd3",
               "why": "Guards e4 and prepares c4 or castling.",
               "r": [
                {
                 "m": "Nf6",
                 "w": 60,
                 "why": "Black develops and hits e4.",
                 "n": {
                  "m": "O-O",
                  "why": "Castle.",
                  "r": [
                   {
                    "m": "Qc7",
                    "w": 100,
                    "why": "Black eyes h2 and e5.",
                    "n": {
                     "m": "Qe2",
                     "why": "Guards e4 and prepares c4.",
                     "r": []
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "Bc5",
                 "w": 40,
                 "why": "Black hits your d4 knight.",
                 "n": {
                  "m": "Nb3",
                  "why": "The knight retreats and hits the bishop.",
                  "r": []
                 }
                }
               ]
              }
             },
             {
              "m": "Nc6",
              "w": 35,
              "why": "The Taimanov.",
              "n": {
               "m": "Nc3",
               "why": "Develops.",
               "r": [
                {
                 "m": "Qc7",
                 "w": 100,
                 "why": "Black's queen eyes e5 and h2.",
                 "n": {
                  "m": "Be3",
                  "why": "Develops.",
                  "r": [
                   {
                    "m": "a6",
                    "w": 100,
                    "why": "Black keeps your pieces off b5.",
                    "n": {
                     "m": "Qd2",
                     "why": "Prepares long castling.",
                     "r": [
                      {
                       "m": "Nf6",
                       "w": 100,
                       "why": "Black develops.",
                       "n": {
                        "m": "O-O-O",
                        "why": "Castle long. Your king is safe and your rooks face the center.",
                        "r": []
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "Nf6",
              "w": 25,
              "why": "Black develops and hits e4.",
              "n": {
               "m": "Nc3",
               "why": "Guards e4.",
               "r": [
                {
                 "m": "d6",
                 "w": 50,
                 "why": "Black reaches a Scheveningen.",
                 "n": {
                  "m": "g4",
                  "why": "The Keres Attack: kick the f6 knight before Black castles.",
                  "r": []
                 }
                },
                {
                 "m": "Bb4",
                 "w": 30,
                 "why": "Black pins your knight.",
                 "n": {
                  "m": "e5",
                  "why": "Kicks the f6 knight.",
                  "r": [
                   {
                    "m": "Nd5",
                    "w": 100,
                    "why": "The knight finds a central square.",
                    "n": {
                     "m": "Bd2",
                     "why": "Unpins. Black must deal with the pin's end and the e5 cramp.",
                     "r": []
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "Nc6",
                 "w": 20,
                 "why": "Black develops.",
                 "n": {
                  "m": "Nxc6",
                  "why": "Trade knights.",
                  "r": [
                   {
                    "m": "bxc6",
                    "w": 100,
                    "why": "Black recaptures toward the center.",
                    "n": {
                     "m": "e5",
                     "why": "Kicks the f6 knight.",
                     "r": [
                      {
                       "m": "Nd5",
                       "w": 100,
                       "why": "The knight finds a central square.",
                       "n": {
                        "m": "Ne4",
                        "why": "Your knight heads for d6 and f6.",
                        "r": []
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "g6",
        "w": 5,
        "why": "The Hyperaccelerated Dragon.",
        "n": {
         "m": "d4",
         "why": "Opens the center.",
         "r": [
          {
           "m": "cxd4",
           "w": 100,
           "why": "Black takes.",
           "n": {
            "m": "Qxd4",
            "why": "Recapture with the queen: it hits the h8 rook.",
            "r": []
           }
          }
         ]
        }
       }
      ]
     }
    }
   ]
  }
 },
 {
  "id": "ruy",
  "name": "Ruy Lopez",
  "side": "w",
  "group": "White, 1.e4",
  "intro": "You pressure the knight that defends e5. The Closed Ruy Lopez is a long fight where you slowly prepare d4 and improve every piece. Against the Berlin you win the pawn back with Re1 and avoid the early queen trade. Short answers to 2...d6 and 2...Nf6 are included.",
  "root": {
   "m": "e4",
   "why": "Takes the center and opens lines for the queen and the light-squared bishop.",
   "r": [
    {
     "m": "e5",
     "w": 100,
     "why": "Black claims an equal share of the center.",
     "n": {
      "m": "Nf3",
      "why": "Develops toward the center and attacks e5 at once.",
      "r": [
       {
        "m": "Nc6",
        "w": 85,
        "why": "Defends e5 while developing a piece.",
        "n": {
         "m": "Bb5",
         "why": "Attacks the knight that defends e5. It isn't a real threat yet, but the pressure lasts all game.",
         "r": [
          {
           "m": "a6",
           "w": 75,
           "why": "The Morphy Defense: Black asks the bishop right away whether it will take or retreat.",
           "n": {
            "m": "Ba4",
            "why": "Keeps the pressure on c6 instead of trading the bishop.",
            "r": [
             {
              "m": "Nf6",
              "w": 100,
              "why": "Develops with an attack on e4.",
              "n": {
               "m": "O-O",
               "why": "You don't need to defend e4 yet: if Black takes it, Re1 wins it back. Castling first is the main line.",
               "r": [
                {
                 "m": "Be7",
                 "w": 75,
                 "why": "The Closed Ruy Lopez. Black gets ready to castle and leaves e4 alone.",
                 "n": {
                  "m": "Re1",
                  "why": "Now e4 is protected for real, and Bxc6 followed by Nxe5 is a threat.",
                  "r": [
                   {
                    "m": "b5",
                    "w": 100,
                    "why": "Kicks the bishop and ends that threat.",
                    "n": {
                     "m": "Bb3",
                     "why": "The bishop settles on the diagonal toward f7.",
                     "r": [
                      {
                       "m": "d6",
                       "w": 65,
                       "why": "Black defends e5 solidly and opens the c8 bishop.",
                       "n": {
                        "m": "c3",
                        "why": "Prepares d4 and keeps a retreat on c2 for your bishop.",
                        "r": [
                         {
                          "m": "O-O",
                          "w": 100,
                          "why": "Black castles.",
                          "n": {
                           "m": "h3",
                           "why": "Stops ...Bg4, which would pin the knight that supports d4. d4 comes next.",
                           "r": []
                          }
                         }
                        ]
                       }
                      },
                      {
                       "m": "O-O",
                       "w": 35,
                       "why": "Black castles first. That keeps the Marshall Gambit (...d5) in the air.",
                       "n": {
                        "m": "h3",
                        "why": "A calm way to sidestep the Marshall: you keep options of c3 and d4, or d3, next.",
                        "r": []
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "Nxe4",
                 "w": 25,
                 "why": "The Open Ruy Lopez: Black takes the pawn.",
                 "n": {
                  "m": "d4",
                  "why": "Hits the center at once, while Black's knight on e4 is exposed.",
                  "r": [
                   {
                    "m": "b5",
                    "w": 100,
                    "why": "Black has to deal with the pin on the e-file and the bishop first.",
                    "n": {
                     "m": "Bb3",
                     "why": "The bishop steps back and still eyes f7.",
                     "r": [
                      {
                       "m": "d5",
                       "w": 100,
                       "why": "Black supports the e4 knight.",
                       "n": {
                        "m": "dxe5",
                        "why": "Takes back the pawn and gains space.",
                        "r": [
                         {
                          "m": "Be6",
                          "w": 100,
                          "why": "Black develops and protects d5.",
                          "n": {
                           "m": "c3",
                           "why": "Gives your bishop a retreat on c2 and keeps the center under control.",
                           "r": []
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "Nf6",
           "w": 25,
           "why": "The Berlin Defense: Black hits e4 at once.",
           "n": {
            "m": "O-O",
            "why": "Castle. If Black takes on e4, you win the pawn back.",
            "r": [
             {
              "m": "Nxe4",
              "w": 75,
              "why": "Black takes the pawn.",
              "n": {
               "m": "Re1",
               "why": "Wins the pawn back without the early queen trade of the Berlin endgame.",
               "r": [
                {
                 "m": "Nd6",
                 "w": 100,
                 "why": "The knight steps away and attacks your bishop.",
                 "n": {
                  "m": "Nxe5",
                  "why": "Takes the pawn back.",
                  "r": [
                   {
                    "m": "Be7",
                    "w": 100,
                    "why": "Black gets ready to castle.",
                    "n": {
                     "m": "Bf1",
                     "why": "The bishop retreats safely. Your rook and knight stay active on the e-file.",
                     "r": [
                      {
                       "m": "Nxe5",
                       "w": 100,
                       "why": "Black trades the knight on e5.",
                       "n": {
                        "m": "Rxe5",
                        "why": "Recapture with the rook.",
                        "r": [
                         {
                          "m": "O-O",
                          "w": 100,
                          "why": "Black castles.",
                          "n": {
                           "m": "d4",
                           "why": "Takes the center. You keep a small, lasting edge in space.",
                           "r": []
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "Bc5",
              "w": 25,
              "why": "Black develops instead of taking.",
              "n": {
               "m": "c3",
               "why": "Prepares d4 to hit the bishop and take the center.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "d6",
        "w": 8,
        "why": "The Philidor Defense: solid, but a little passive.",
        "n": {
         "m": "d4",
         "why": "Take the center while Black's setup is cramped.",
         "r": [
          {
           "m": "exd4",
           "w": 40,
           "why": "Black gives up the center.",
           "n": {
            "m": "Nxd4",
            "why": "Recapture. You have more space and easy development.",
            "r": [
             {
              "m": "Nf6",
              "w": 100,
              "why": "Develops and hits e4.",
              "n": {
               "m": "Nc3",
               "why": "Defends e4 and develops. Bf4 or Be3 and long or short castling follow.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "Nf6",
           "w": 60,
           "why": "Black hits e4 and keeps the pawn on e5.",
           "n": {
            "m": "Nc3",
            "why": "Defends e4 and develops.",
            "r": [
             {
              "m": "Nbd7",
              "w": 100,
              "why": "Black's knight supports e5. This setup is called the Lion.",
              "n": {
               "m": "Bc4",
               "why": "Aims at f7. Black has to watch for Bxf7+ and Ng5 tricks.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "Nf6",
        "w": 7,
        "why": "The Petroff Defense: Black counterattacks e4 instead of defending e5.",
        "n": {
         "m": "Nxe5",
         "why": "Take the pawn. Black has to win it back carefully.",
         "r": [
          {
           "m": "d6",
           "w": 100,
           "why": "The right order: kick the knight first, then take on e4.",
           "n": {
            "m": "Nf3",
            "why": "The knight goes back to f3.",
            "r": [
             {
              "m": "Nxe4",
              "w": 100,
              "why": "Black wins the pawn back.",
              "n": {
               "m": "d4",
               "why": "Takes the center. Bd3 and castling come next.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       }
      ]
     }
    }
   ]
  }
 },
 {
  "id": "scotch",
  "name": "Scotch Game",
  "side": "w",
  "group": "White, 1.e4",
  "intro": "You open the center at once with d4. The game gets open and direct, with less theory to remember than the Ruy Lopez. Short answers to 2...d6 and 2...Nf6 are included.",
  "root": {
   "m": "e4",
   "why": "Takes the center and opens lines for the queen and the light-squared bishop.",
   "r": [
    {
     "m": "e5",
     "w": 100,
     "why": "Black claims an equal share of the center.",
     "n": {
      "m": "Nf3",
      "why": "Develops toward the center and attacks e5 at once.",
      "r": [
       {
        "m": "Nc6",
        "w": 85,
        "why": "Defends e5 while developing a piece.",
        "n": {
         "m": "d4",
         "why": "The Scotch: you challenge e5 right away and open the center.",
         "r": [
          {
           "m": "exd4",
           "w": 100,
           "why": "Black takes. Holding e5 would only give you more space.",
           "n": {
            "m": "Nxd4",
            "why": "Recapture. Your knight sits in the center and you have a pawn on e4 against none.",
            "r": [
             {
              "m": "Bc5",
              "w": 40,
              "why": "Black develops and hits your d4 knight.",
              "n": {
               "m": "Nxc6",
               "why": "Trade first, so the bishop's pressure on d4 hits nothing.",
               "r": [
                {
                 "m": "Qf6",
                 "w": 100,
                 "why": "Black threatens mate with ...Qxf2.",
                 "n": {
                  "m": "Qd2",
                  "why": "Covers f2 and keeps your queen ready for Nc3 and Bd3 or long castling.",
                  "r": [
                   {
                    "m": "dxc6",
                    "w": 100,
                    "why": "Black recaptures toward the center and opens the c8 bishop.",
                    "n": {
                     "m": "Nc3",
                     "why": "Develops. Bd3, castling and Na4 to hit the c5 bishop are your next ideas.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "Nf6",
              "w": 45,
              "why": "Black develops and hits e4.",
              "n": {
               "m": "Nxc6",
               "why": "Trade first: after ...bxc6 your e5 push comes with gain of time.",
               "r": [
                {
                 "m": "bxc6",
                 "w": 100,
                 "why": "Black recaptures toward the center.",
                 "n": {
                  "m": "e5",
                  "why": "Kicks the f6 knight out of its good square.",
                  "r": [
                   {
                    "m": "Qe7",
                    "w": 100,
                    "why": "Pins your e5 pawn to your king, so it can't be left unguarded.",
                    "n": {
                     "m": "Qe2",
                     "why": "Defends e5 and breaks the pin.",
                     "r": [
                      {
                       "m": "Nd5",
                       "w": 100,
                       "why": "The knight finds a central square.",
                       "n": {
                        "m": "c4",
                        "why": "Kicks the knight again and takes space.",
                        "r": [
                         {
                          "m": "Nb6",
                          "w": 50,
                          "why": "The knight drops back.",
                          "n": {
                           "m": "Nd2",
                           "why": "Develops. Your knight can go to f3 or b3 later, and b3 and Bb2 can follow.",
                           "r": []
                          }
                         },
                         {
                          "m": "Ba6",
                          "w": 50,
                          "why": "Pins your c4 pawn against your queen.",
                          "n": {
                           "m": "b3",
                           "why": "Supports c4, so the pin wins nothing.",
                           "r": []
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "Qh4",
              "w": 15,
              "why": "Black goes after e4 with the queen.",
              "n": {
               "m": "Nb5",
               "why": "Threatens Nxc7+, forking king and rook, so Black has no time to grab e4.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "d6",
        "w": 8,
        "why": "The Philidor Defense: solid, but a little passive.",
        "n": {
         "m": "d4",
         "why": "Take the center while Black's setup is cramped.",
         "r": [
          {
           "m": "exd4",
           "w": 40,
           "why": "Black gives up the center.",
           "n": {
            "m": "Nxd4",
            "why": "Recapture. You have more space and easy development.",
            "r": [
             {
              "m": "Nf6",
              "w": 100,
              "why": "Develops and hits e4.",
              "n": {
               "m": "Nc3",
               "why": "Defends e4 and develops. Bf4 or Be3 and long or short castling follow.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "Nf6",
           "w": 60,
           "why": "Black hits e4 and keeps the pawn on e5.",
           "n": {
            "m": "Nc3",
            "why": "Defends e4 and develops.",
            "r": [
             {
              "m": "Nbd7",
              "w": 100,
              "why": "Black's knight supports e5. This setup is called the Lion.",
              "n": {
               "m": "Bc4",
               "why": "Aims at f7. Black has to watch for Bxf7+ and Ng5 tricks.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "Nf6",
        "w": 7,
        "why": "The Petroff Defense: Black counterattacks e4 instead of defending e5.",
        "n": {
         "m": "Nxe5",
         "why": "Take the pawn. Black has to win it back carefully.",
         "r": [
          {
           "m": "d6",
           "w": 100,
           "why": "The right order: kick the knight first, then take on e4.",
           "n": {
            "m": "Nf3",
            "why": "The knight goes back to f3.",
            "r": [
             {
              "m": "Nxe4",
              "w": 100,
              "why": "Black wins the pawn back.",
              "n": {
               "m": "d4",
               "why": "Takes the center. Bd3 and castling come next.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       }
      ]
     }
    }
   ]
  }
 },
 {
  "id": "vienna",
  "name": "Vienna Game",
  "side": "w",
  "group": "White, 1.e4",
  "intro": "Against 1...e5 you play 2.Nc3 and often follow with f4, opening the f-file for an attack. Less theory than 2.Nf3 lines and full of tactical chances. Covers 2...Nf6, 2...Nc6 and 2...Bc5.",
  "root": {
   "m": "e4",
   "why": "Takes the center and opens lines for the queen and the light-squared bishop.",
   "r": [
    {
     "m": "e5",
     "w": 100,
     "why": "Black claims an equal share of the center.",
     "n": {
      "m": "Nc3",
      "why": "The Vienna: develops, guards e4, and keeps the f-pawn free to push to f4.",
      "r": [
       {
        "m": "Nf6",
        "w": 60,
        "why": "Black develops and hits e4.",
        "n": {
         "m": "f4",
         "why": "The Vienna Gambit: you strike at e5 and open the f-file.",
         "r": [
          {
           "m": "d5",
           "w": 60,
           "why": "The best answer: Black counterattacks in the center.",
           "n": {
            "m": "fxe5",
            "why": "Take. Your pawn on e5 gains space and kicks the knight later.",
            "r": [
             {
              "m": "Nxe4",
              "w": 100,
              "why": "Black's knight jumps into the center.",
              "n": {
               "m": "Nf3",
               "why": "Develops and guards e5. d4 and Bd3 come next.",
               "r": [
                {
                 "m": "Be7",
                 "w": 50,
                 "why": "Black develops and gets ready to castle.",
                 "n": {
                  "m": "d4",
                  "why": "Takes the center. Your pawns on d4 and e5 cramp Black.",
                  "r": [
                   {
                    "m": "O-O",
                    "w": 100,
                    "why": "Black castles.",
                    "n": {
                     "m": "Bd3",
                     "why": "Develops and hits the e4 knight. Your pieces point at Black's king.",
                     "r": []
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "Nc6",
                 "w": 25,
                 "why": "Black develops and adds pressure on e5.",
                 "n": {
                  "m": "Qe2",
                  "why": "Hits the e4 knight and guards e5.",
                  "r": []
                 }
                },
                {
                 "m": "Bg4",
                 "w": 25,
                 "why": "Black pins the f3 knight.",
                 "n": {
                  "m": "Qe2",
                  "why": "Hits the e4 knight and unpins.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "exf4",
           "w": 25,
           "why": "Black takes the pawn.",
           "n": {
            "m": "e5",
            "why": "Kicks the knight back home.",
            "r": [
             {
              "m": "Ng8",
              "w": 100,
              "why": "The knight has nowhere better.",
              "n": {
               "m": "Nf3",
               "why": "Develops. d4 and Bxf4 win the pawn back with a big lead in development.",
               "r": [
                {
                 "m": "d6",
                 "w": 100,
                 "why": "Black hits your e5 pawn.",
                 "n": {
                  "m": "d4",
                  "why": "Supports e5 and opens the c1 bishop to take back on f4.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "d6",
           "w": 15,
           "why": "Black keeps e5 solid.",
           "n": {
            "m": "Nf3",
            "why": "Develops. You keep a strong center and the f-file.",
            "r": []
           }
          }
         ]
        }
       },
       {
        "m": "Nc6",
        "w": 25,
        "why": "Black develops and guards e5.",
        "n": {
         "m": "Bc4",
         "why": "The bishop aims at f7.",
         "r": [
          {
           "m": "Nf6",
           "w": 60,
           "why": "Black develops and hits e4.",
           "n": {
            "m": "d3",
            "why": "Guards e4 and opens the c1 bishop. f4 can follow.",
            "r": [
             {
              "m": "Bc5",
              "w": 50,
              "why": "Black aims the bishop at f2.",
              "n": {
               "m": "Nf3",
               "why": "Develops. Pushing f4 now would allow ...Ng4, hitting f2. Castle, then think about f4 later.",
               "r": []
              }
             },
             {
              "m": "Bb4",
              "w": 30,
              "why": "Black pins the c3 knight.",
              "n": {
               "m": "Nf3",
               "why": "Develops and gets ready to castle.",
               "r": []
              }
             },
             {
              "m": "Na5",
              "w": 20,
              "why": "Black goes after your bishop.",
              "n": {
               "m": "Nge2",
               "why": "Keeps the knight flexible. If ...Nxc4, dxc4 opens your d-file.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "Bc5",
           "w": 40,
           "why": "Black aims the bishop at f2.",
           "n": {
            "m": "Qg4",
            "why": "Hits g7 and the c5 bishop at the same time.",
            "r": [
             {
              "m": "g6",
              "w": 60,
              "why": "Black guards g7.",
              "n": {
               "m": "Qf3",
               "why": "Eyes f7. Nge2 and d3 come next.",
               "r": []
              }
             },
             {
              "m": "Qf6",
              "w": 40,
              "why": "Black guards g7 with the queen.",
              "n": {
               "m": "Nd5",
               "why": "Hits the queen and c7. ...Qxf2+ Kd1 leaves Black's queen in trouble.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "Bc5",
        "w": 15,
        "why": "Black develops the bishop first.",
        "n": {
         "m": "Nf3",
         "why": "Develops and hits e5.",
         "r": [
          {
           "m": "d6",
           "w": 100,
           "why": "Black guards e5.",
           "n": {
            "m": "d4",
            "why": "Takes the center and opens lines while Black's bishop is exposed.",
            "r": []
           }
          }
         ]
        }
       }
      ]
     }
    }
   ]
  }
 },
 {
  "id": "catalan",
  "name": "Catalan Opening",
  "side": "w",
  "group": "White, 1.d4",
  "intro": "You combine the Queen's Gambit with a kingside fianchetto: c4, g3 and Bg2. The bishop on g2 presses the long diagonal for the whole game, and even if Black grabs the c4 pawn you usually win it back. Covers 1...Nf6 (with ...e6, ...g6 or ...c5) and 1...d5, using the Queen's Gambit lines against the Slav and the Accepted.",
  "root": {
   "m": "d4",
   "why": "Takes the center and opens the c1 bishop.",
   "r": [
    {
     "m": "Nf6",
     "w": 55,
     "why": "Black develops and stops e4.",
     "n": {
      "m": "c4",
      "why": "Takes space and fights for d5.",
      "r": [
       {
        "m": "e6",
        "w": 50,
        "why": "Black opens the f8 bishop and prepares ...d5.",
        "n": {
         "m": "g3",
         "why": "The Catalan: your bishop will go to g2.",
         "r": [
          {
           "m": "d5",
           "w": 50,
           "why": "Black takes the center.",
           "n": {
            "m": "Bg2",
            "why": "The Catalan bishop eyes d5 and b7.",
            "r": [
             {
              "m": "Be7",
              "w": 50,
              "why": "The Closed Catalan: Black develops quietly.",
              "n": {
               "m": "Nf3",
               "why": "Develops and gets ready to castle.",
               "r": [
                {
                 "m": "O-O",
                 "w": 100,
                 "why": "Black castles.",
                 "n": {
                  "m": "O-O",
                  "why": "Castle.",
                  "r": [
                   {
                    "m": "dxc4",
                    "w": 50,
                    "why": "Black takes the pawn.",
                    "n": {
                     "m": "Qc2",
                     "why": "Wins the pawn back with Qxc4.",
                     "r": [
                      {
                       "m": "a6",
                       "w": 100,
                       "why": "Black prepares ...b5 to hold on.",
                       "n": {
                        "m": "Qxc4",
                        "why": "Take it back now.",
                        "r": [
                         {
                          "m": "b5",
                          "w": 100,
                          "why": "Black gains space with tempo.",
                          "n": {
                           "m": "Qc2",
                           "why": "The queen steps back.",
                           "r": [
                            {
                             "m": "Bb7",
                             "w": 100,
                             "why": "Black's bishop fights your g2 bishop.",
                             "n": {
                              "m": "Bd2",
                              "why": "Develops and covers b4 and a5. Rc1 comes next.",
                              "r": []
                             }
                            }
                           ]
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   },
                   {
                    "m": "c6",
                    "w": 30,
                    "why": "Black keeps d5 solid.",
                    "n": {
                     "m": "Qc2",
                     "why": "Prepares Nbd2 and e4.",
                     "r": [
                      {
                       "m": "Nbd7",
                       "w": 100,
                       "why": "Black develops.",
                       "n": {
                        "m": "Nbd2",
                        "why": "Supports e4.",
                        "r": []
                       }
                      }
                     ]
                    }
                   },
                   {
                    "m": "Nbd7",
                    "w": 20,
                    "why": "Black develops.",
                    "n": {
                     "m": "Qc2",
                     "why": "Prepares Nbd2 and e4.",
                     "r": [
                      {
                       "m": "c6",
                       "w": 100,
                       "why": "Black keeps d5 solid.",
                       "n": {
                        "m": "Nbd2",
                        "why": "Supports e4.",
                        "r": []
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "dxc4",
              "w": 30,
              "why": "The Open Catalan: Black takes at once.",
              "n": {
               "m": "Nf3",
               "why": "Develops. You win the pawn back soon.",
               "r": [
                {
                 "m": "a6",
                 "w": 40,
                 "why": "Black prepares ...b5.",
                 "n": {
                  "m": "O-O",
                  "why": "Castle. Ne5 or a4 win the pawn back.",
                  "r": []
                 }
                },
                {
                 "m": "c5",
                 "w": 30,
                 "why": "Black hits d4.",
                 "n": {
                  "m": "O-O",
                  "why": "Castle. Qa4+ or Ne5 win the pawn back.",
                  "r": []
                 }
                },
                {
                 "m": "Nc6",
                 "w": 30,
                 "why": "Black develops and presses d4.",
                 "n": {
                  "m": "Qa4",
                  "why": "Pins the knight and hits c4.",
                  "r": []
                 }
                }
               ]
              }
             },
             {
              "m": "Bb4+",
              "w": 20,
              "why": "Black checks.",
              "n": {
               "m": "Bd2",
               "why": "Blocks and offers a trade.",
               "r": [
                {
                 "m": "Be7",
                 "w": 100,
                 "why": "Black retreats.",
                 "n": {
                  "m": "Nf3",
                  "why": "Develops.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "Bb4+",
           "w": 30,
           "why": "The Bogo-Indian idea: Black checks first.",
           "n": {
            "m": "Bd2",
            "why": "Blocks and offers a trade.",
            "r": [
             {
              "m": "Be7",
              "w": 50,
              "why": "Black retreats.",
              "n": {
               "m": "Bg2",
               "why": "The fianchetto.",
               "r": [
                {
                 "m": "d5",
                 "w": 100,
                 "why": "Black takes the center.",
                 "n": {
                  "m": "Nf3",
                  "why": "Develops. Castling comes next.",
                  "r": []
                 }
                }
               ]
              }
             },
             {
              "m": "Qe7",
              "w": 50,
              "why": "Black guards the bishop.",
              "n": {
               "m": "Bg2",
               "why": "The fianchetto.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "c5",
           "w": 20,
           "why": "Black hits d4.",
           "n": {
            "m": "d5",
            "why": "Gains space.",
            "r": [
             {
              "m": "exd5",
              "w": 100,
              "why": "Black takes.",
              "n": {
               "m": "cxd5",
               "why": "Recapture.",
               "r": [
                {
                 "m": "d6",
                 "w": 100,
                 "why": "Black controls e5.",
                 "n": {
                  "m": "Nc3",
                  "why": "Develops.",
                  "r": [
                   {
                    "m": "g6",
                    "w": 100,
                    "why": "Black fianchettoes.",
                    "n": {
                     "m": "Bg2",
                     "why": "Your bishop backs the d5 pawn.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "g6",
        "w": 30,
        "why": "Black fianchettoes.",
        "n": {
         "m": "g3",
         "why": "You fianchetto too.",
         "r": [
          {
           "m": "Bg7",
           "w": 70,
           "why": "Black develops.",
           "n": {
            "m": "Bg2",
            "why": "Your bishop takes the long diagonal.",
            "r": [
             {
              "m": "O-O",
              "w": 50,
              "why": "Black castles.",
              "n": {
               "m": "Nc3",
               "why": "Develops.",
               "r": [
                {
                 "m": "d6",
                 "w": 100,
                 "why": "Black sets up a King's Indian.",
                 "n": {
                  "m": "Nf3",
                  "why": "Develops. Castle next.",
                  "r": []
                 }
                }
               ]
              }
             },
             {
              "m": "d5",
              "w": 50,
              "why": "Black strikes in the center.",
              "n": {
               "m": "cxd5",
               "why": "Take.",
               "r": [
                {
                 "m": "Nxd5",
                 "w": 100,
                 "why": "Black recaptures.",
                 "n": {
                  "m": "Nf3",
                  "why": "Develops. Castle next.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "d5",
           "w": 30,
           "why": "The Grünfeld: Black strikes in the center.",
           "n": {
            "m": "cxd5",
            "why": "Take.",
            "r": [
             {
              "m": "Nxd5",
              "w": 100,
              "why": "Black recaptures.",
              "n": {
               "m": "Bg2",
               "why": "Your bishop hits d5.",
               "r": [
                {
                 "m": "Bg7",
                 "w": 100,
                 "why": "Black develops.",
                 "n": {
                  "m": "Nf3",
                  "why": "Develops. Castle next.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "c5",
        "w": 10,
        "why": "Black hits d4.",
        "n": {
         "m": "d5",
         "why": "Gains space.",
         "r": [
          {
           "m": "e6",
           "w": 50,
           "why": "Black hits d5.",
           "n": {
            "m": "Nc3",
            "why": "Develops and guards d5.",
            "r": []
           }
          },
          {
           "m": "b5",
           "w": 30,
           "why": "The Benko Gambit.",
           "n": {
            "m": "Nf3",
            "why": "Declines calmly. Keep developing.",
            "r": []
           }
          },
          {
           "m": "d6",
           "w": 20,
           "why": "Black controls e5.",
           "n": {
            "m": "Nc3",
            "why": "Develops.",
            "r": []
           }
          }
         ]
        }
       }
      ]
     }
    },
    {
     "m": "d5",
     "w": 45,
     "why": "Black takes an equal share of the center.",
     "n": {
      "m": "c4",
      "why": "The Queen's Gambit move: you hit d5 from the side.",
      "r": [
       {
        "m": "e6",
        "w": 45,
        "why": "Black holds d5.",
        "n": {
         "m": "Nf3",
         "why": "Develops.",
         "r": [
          {
           "m": "Nf6",
           "w": 100,
           "why": "Black develops.",
           "n": {
            "m": "g3",
            "why": "The Catalan: your bishop will go to g2.",
            "r": [
             {
              "m": "Be7",
              "w": 50,
              "why": "Black develops quietly.",
              "n": {
               "m": "Bg2",
               "why": "The fianchetto.",
               "r": [
                {
                 "m": "O-O",
                 "w": 100,
                 "why": "Black castles.",
                 "n": {
                  "m": "O-O",
                  "why": "Castle.",
                  "r": []
                 }
                }
               ]
              }
             },
             {
              "m": "dxc4",
              "w": 30,
              "why": "Black takes.",
              "n": {
               "m": "Bg2",
               "why": "The fianchetto. You win the pawn back soon.",
               "r": []
              }
             },
             {
              "m": "Bb4+",
              "w": 20,
              "why": "Black checks.",
              "n": {
               "m": "Bd2",
               "why": "Blocks and offers a trade.",
               "r": [
                {
                 "m": "Be7",
                 "w": 100,
                 "why": "Black retreats.",
                 "n": {
                  "m": "Bg2",
                  "why": "The fianchetto.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "c6",
        "w": 35,
        "why": "The Slav: Black holds d5 and keeps the c8 bishop free.",
        "n": {
         "m": "Nf3",
         "why": "Develops and covers e5.",
         "r": [
          {
           "m": "Nf6",
           "w": 100,
           "why": "Black develops.",
           "n": {
            "m": "Nc3",
            "why": "Adds pressure on d5.",
            "r": [
             {
              "m": "dxc4",
              "w": 55,
              "why": "Black takes the pawn and plans ...b5 to hold it.",
              "n": {
               "m": "a4",
               "why": "Stops ...b5, so Black can't hold on to the extra pawn.",
               "r": [
                {
                 "m": "Bf5",
                 "w": 100,
                 "why": "Black develops the bishop before closing it in with ...e6.",
                 "n": {
                  "m": "e3",
                  "why": "Opens your f1 bishop, which takes back on c4.",
                  "r": [
                   {
                    "m": "e6",
                    "w": 100,
                    "why": "Black opens the f8 bishop.",
                    "n": {
                     "m": "Bxc4",
                     "why": "Pawn regained. You have a little more central space.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "e6",
              "w": 45,
              "why": "The Semi-Slav: Black holds d5 with two pawns.",
              "n": {
               "m": "e3",
               "why": "Solid: protects d4 and opens the f1 bishop.",
               "r": [
                {
                 "m": "Nbd7",
                 "w": 100,
                 "why": "Black develops and prepares ...dxc4 and ...b5.",
                 "n": {
                  "m": "Qc2",
                  "why": "Supports a later e4 and keeps the queen safe from ...b5 ideas.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "dxc4",
        "w": 20,
        "why": "The Queen's Gambit Accepted: Black takes the pawn.",
        "n": {
         "m": "Nf3",
         "why": "Develops and stops ...e5.",
         "r": [
          {
           "m": "Nf6",
           "w": 100,
           "why": "Black develops.",
           "n": {
            "m": "e3",
            "why": "Opens your f1 bishop to win the pawn back.",
            "r": [
             {
              "m": "e6",
              "w": 100,
              "why": "Black opens the f8 bishop.",
              "n": {
               "m": "Bxc4",
               "why": "Pawn regained.",
               "r": [
                {
                 "m": "c5",
                 "w": 100,
                 "why": "Black hits your center.",
                 "n": {
                  "m": "O-O",
                  "why": "Castle. Qe2 or a4 and a central push come next.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       }
      ]
     }
    }
   ]
  }
 },
 {
  "id": "london",
  "name": "London System",
  "side": "w",
  "group": "White, 1.d4",
  "intro": "A system more than an opening: d4, Bf4, e3, Nf3, c3 and Nbd2 against almost anything. Easy to learn, solid, and it covers both 1...d5 and 1...Nf6.",
  "root": {
   "m": "d4",
   "why": "Takes the center and opens the c1 bishop.",
   "r": [
    {
     "m": "d5",
     "w": 55,
     "why": "Black takes an equal share of the center.",
     "n": {
      "m": "Bf4",
      "why": "The London bishop goes out before e3 can lock it in.",
      "r": [
       {
        "m": "Nf6",
        "w": 70,
        "why": "Black develops.",
        "n": {
         "m": "e3",
         "why": "Opens your f1 bishop and supports d4.",
         "r": [
          {
           "m": "e6",
           "w": 50,
           "why": "Black opens the f8 bishop.",
           "n": {
            "m": "Nf3",
            "why": "Develops and covers e5.",
            "r": [
             {
              "m": "c5",
              "w": 60,
              "why": "Black hits your center.",
              "n": {
               "m": "c3",
               "why": "The London triangle: c3, d4 and e3 hold the center.",
               "r": [
                {
                 "m": "Nc6",
                 "w": 100,
                 "why": "Black adds pressure on d4.",
                 "n": {
                  "m": "Nbd2",
                  "why": "Develops and supports a later e4.",
                  "r": [
                   {
                    "m": "Bd6",
                    "w": 100,
                    "why": "Black offers to trade your good bishop.",
                    "n": {
                     "m": "Bg3",
                     "why": "Keep the bishop. If ...Bxg3, hxg3 opens the h-file for your rook.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "Bd6",
              "w": 40,
              "why": "Black offers to trade bishops at once.",
              "n": {
               "m": "Bg3",
               "why": "Keep the bishop. If ...Bxg3, hxg3 opens the h-file for your rook.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "c5",
           "w": 30,
           "why": "Black hits your center right away.",
           "n": {
            "m": "c3",
            "why": "The London triangle: c3, d4 and e3 hold the center.",
            "r": []
           }
          },
          {
           "m": "Bf5",
           "w": 20,
           "why": "Black copies you and develops the bishop outside the pawns.",
           "n": {
            "m": "c4",
            "why": "Hits d5 from the side, now that Black's c8 bishop has left the queenside.",
            "r": []
           }
          }
         ]
        }
       },
       {
        "m": "c5",
        "w": 30,
        "why": "Black hits your center at once.",
        "n": {
         "m": "e3",
         "why": "Supports d4, so ...cxd4 can be met by exd4.",
         "r": [
          {
           "m": "Nc6",
           "w": 100,
           "why": "Black adds pressure on d4.",
           "n": {
            "m": "Nf3",
            "why": "Develops. c3 and Nbd2 come next.",
            "r": []
           }
          }
         ]
        }
       }
      ]
     }
    },
    {
     "m": "Nf6",
     "w": 45,
     "why": "Black develops and keeps options open.",
     "n": {
      "m": "Bf4",
      "why": "The London bishop goes out early.",
      "r": [
       {
        "m": "g6",
        "w": 40,
        "why": "Black heads for a King's Indian setup.",
        "n": {
         "m": "e3",
         "why": "Opens your f1 bishop and supports d4.",
         "r": [
          {
           "m": "Bg7",
           "w": 100,
           "why": "Black fianchettoes.",
           "n": {
            "m": "Nf3",
            "why": "Develops and covers e5.",
            "r": [
             {
              "m": "O-O",
              "w": 100,
              "why": "Black castles.",
              "n": {
               "m": "Be2",
               "why": "Develops and gets ready to castle.",
               "r": [
                {
                 "m": "d6",
                 "w": 100,
                 "why": "Black prepares ...e5 or ...c5.",
                 "n": {
                  "m": "h3",
                  "why": "Gives your bishop a retreat on h2, safe from ...Nh5.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "e6",
        "w": 30,
        "why": "Black opens the f8 bishop.",
        "n": {
         "m": "e3",
         "why": "Opens your f1 bishop and supports d4.",
         "r": [
          {
           "m": "c5",
           "w": 100,
           "why": "Black hits your center.",
           "n": {
            "m": "c3",
            "why": "The London triangle: c3, d4 and e3 hold the center.",
            "r": []
           }
          }
         ]
        }
       },
       {
        "m": "c5",
        "w": 30,
        "why": "Black hits your center at once.",
        "n": {
         "m": "e3",
         "why": "Supports d4, so ...cxd4 can be met by exd4.",
         "r": []
        }
       }
      ]
     }
    }
   ]
  }
 },
 {
  "id": "qg",
  "name": "Queen's Gambit",
  "side": "w",
  "group": "White, 1.d4",
  "intro": "You offer the c-pawn to pull Black's d-pawn away from the center. It isn't a real gambit: if Black holds on to the pawn, you win it back. Covers the Queen's Gambit Declined, the Slav, the Semi-Slav and the Queen's Gambit Accepted. Against 1...Nf6 you need a separate plan.",
  "root": {
   "m": "d4",
   "why": "Takes the center and opens the c1 bishop.",
   "r": [
    {
     "m": "d5",
     "w": 100,
     "why": "Black takes an equal share of the center.",
     "n": {
      "m": "c4",
      "why": "The Queen's Gambit: you hit d5 from the side to pull it away from the center.",
      "r": [
       {
        "m": "e6",
        "w": 45,
        "why": "The Queen's Gambit Declined: Black holds d5 with a pawn.",
        "n": {
         "m": "Nc3",
         "why": "Develops and adds pressure on d5.",
         "r": [
          {
           "m": "Nf6",
           "w": 100,
           "why": "Black develops and defends d5 again.",
           "n": {
            "m": "Bg5",
            "why": "Pins the knight that guards d5.",
            "r": [
             {
              "m": "Be7",
              "w": 100,
              "why": "Black breaks the pin.",
              "n": {
               "m": "e3",
               "why": "Opens the f1 bishop and keeps d4 solid.",
               "r": [
                {
                 "m": "O-O",
                 "w": 100,
                 "why": "Black castles.",
                 "n": {
                  "m": "Nf3",
                  "why": "Develops and covers e5.",
                  "r": [
                   {
                    "m": "h6",
                    "w": 60,
                    "why": "Black asks the bishop what it wants.",
                    "n": {
                     "m": "Bh4",
                     "why": "Keeps the pin.",
                     "r": [
                      {
                       "m": "b6",
                       "w": 50,
                       "why": "The Tartakower: Black prepares ...Bb7 to fight for e4.",
                       "n": {
                        "m": "Be2",
                        "why": "Develops and gets ready to castle. Rc1 and cxd5 come next.",
                        "r": []
                       }
                      },
                      {
                       "m": "Ne4",
                       "w": 50,
                       "why": "The Lasker Defense: Black trades pieces to free the position.",
                       "n": {
                        "m": "Bxe7",
                        "why": "Trade bishops.",
                        "r": [
                         {
                          "m": "Qxe7",
                          "w": 100,
                          "why": "Black recaptures.",
                          "n": {
                           "m": "Rc1",
                           "why": "Your rook goes to the c-file, which tends to open.",
                           "r": []
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   },
                   {
                    "m": "Nbd7",
                    "w": 40,
                    "why": "Black develops and keeps ...c5 or ...c6 ready.",
                    "n": {
                     "m": "Rc1",
                     "why": "Your rook goes to the c-file, which tends to open.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "c6",
        "w": 35,
        "why": "The Slav: Black holds d5 and keeps the c8 bishop free.",
        "n": {
         "m": "Nf3",
         "why": "Develops and covers e5.",
         "r": [
          {
           "m": "Nf6",
           "w": 100,
           "why": "Black develops.",
           "n": {
            "m": "Nc3",
            "why": "Adds pressure on d5.",
            "r": [
             {
              "m": "dxc4",
              "w": 55,
              "why": "Black takes the pawn and plans ...b5 to hold it.",
              "n": {
               "m": "a4",
               "why": "Stops ...b5, so Black can't hold on to the extra pawn.",
               "r": [
                {
                 "m": "Bf5",
                 "w": 100,
                 "why": "Black develops the bishop before closing it in with ...e6.",
                 "n": {
                  "m": "e3",
                  "why": "Opens your f1 bishop, which takes back on c4.",
                  "r": [
                   {
                    "m": "e6",
                    "w": 100,
                    "why": "Black opens the f8 bishop.",
                    "n": {
                     "m": "Bxc4",
                     "why": "Pawn regained. You have a little more central space.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "e6",
              "w": 45,
              "why": "The Semi-Slav: Black holds d5 with two pawns.",
              "n": {
               "m": "e3",
               "why": "Solid: protects d4 and opens the f1 bishop.",
               "r": [
                {
                 "m": "Nbd7",
                 "w": 100,
                 "why": "Black develops and prepares ...dxc4 and ...b5.",
                 "n": {
                  "m": "Qc2",
                  "why": "Supports a later e4 and keeps the queen safe from ...b5 ideas.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "dxc4",
        "w": 20,
        "why": "The Queen's Gambit Accepted: Black takes the pawn.",
        "n": {
         "m": "Nf3",
         "why": "Develops and stops ...e5.",
         "r": [
          {
           "m": "Nf6",
           "w": 100,
           "why": "Black develops.",
           "n": {
            "m": "e3",
            "why": "Opens your f1 bishop to win the pawn back.",
            "r": [
             {
              "m": "e6",
              "w": 100,
              "why": "Black opens the f8 bishop.",
              "n": {
               "m": "Bxc4",
               "why": "Pawn regained.",
               "r": [
                {
                 "m": "c5",
                 "w": 100,
                 "why": "Black hits your center.",
                 "n": {
                  "m": "O-O",
                  "why": "Castle. Qe2 or a4 and a central push come next.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       }
      ]
     }
    }
   ]
  }
 },
 {
  "id": "english",
  "name": "English Opening",
  "side": "w",
  "group": "White, other first moves",
  "intro": "You start with 1.c4 and control d5 from the side, usually with Nc3, g3 and Bg2. The game stays flexible and positional, and many lines feel like a Sicilian with an extra move for you. Covers 1...e5, 1...Nf6, 1...c5, 1...e6 and 1...g6.",
  "root": {
   "m": "c4",
   "why": "The English: controls d5 from the side.",
   "r": [
    {
     "m": "e5",
     "w": 35,
     "why": "The Reversed Sicilian: Black takes the center.",
     "n": {
      "m": "Nc3",
      "why": "Develops and controls d5.",
      "r": [
       {
        "m": "Nf6",
        "w": 60,
        "why": "Black develops.",
        "n": {
         "m": "Nf3",
         "why": "Develops and hits e5.",
         "r": [
          {
           "m": "Nc6",
           "w": 70,
           "why": "The Four Knights.",
           "n": {
            "m": "g3",
            "why": "Your bishop will go to g2.",
            "r": [
             {
              "m": "d5",
              "w": 50,
              "why": "Black strikes in the center.",
              "n": {
               "m": "cxd5",
               "why": "Take.",
               "r": [
                {
                 "m": "Nxd5",
                 "w": 100,
                 "why": "Black recaptures.",
                 "n": {
                  "m": "Bg2",
                  "why": "Your bishop hits d5 and c6.",
                  "r": [
                   {
                    "m": "Nb6",
                    "w": 100,
                    "why": "The knight steps away.",
                    "n": {
                     "m": "O-O",
                     "why": "Castle.",
                     "r": [
                      {
                       "m": "Be7",
                       "w": 100,
                       "why": "Black develops.",
                       "n": {
                        "m": "d3",
                        "why": "Opens the c1 bishop. a3 and b4 come next.",
                        "r": []
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "Bb4",
              "w": 50,
              "why": "Black pins your knight.",
              "n": {
               "m": "Bg2",
               "why": "The fianchetto.",
               "r": [
                {
                 "m": "O-O",
                 "w": 100,
                 "why": "Black castles.",
                 "n": {
                  "m": "O-O",
                  "why": "Castle.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "e4",
           "w": 30,
           "why": "Black kicks your knight.",
           "n": {
            "m": "Ng5",
            "why": "Hits the e4 pawn. Black has to spend time defending it, and d3 can break it up.",
            "r": []
           }
          }
         ]
        }
       },
       {
        "m": "Nc6",
        "w": 25,
        "why": "Black develops.",
        "n": {
         "m": "g3",
         "why": "Your bishop will go to g2.",
         "r": [
          {
           "m": "g6",
           "w": 60,
           "why": "Black fianchettoes too.",
           "n": {
            "m": "Bg2",
            "why": "Your bishop takes the long diagonal.",
            "r": [
             {
              "m": "Bg7",
              "w": 100,
              "why": "Black's bishop does the same.",
              "n": {
               "m": "d3",
               "why": "Opens the c1 bishop. Rb1 and b4 come next.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "Nf6",
           "w": 40,
           "why": "Black develops.",
           "n": {
            "m": "Bg2",
            "why": "Your bishop takes the long diagonal.",
            "r": []
           }
          }
         ]
        }
       },
       {
        "m": "Bb4",
        "w": 15,
        "why": "Black pins your knight.",
        "n": {
         "m": "Nd5",
         "why": "Hits the bishop.",
         "r": [
          {
           "m": "Be7",
           "w": 100,
           "why": "The bishop retreats.",
           "n": {
            "m": "d4",
            "why": "Takes the center.",
            "r": []
           }
          }
         ]
        }
       }
      ]
     }
    },
    {
     "m": "Nf6",
     "w": 30,
     "why": "Black develops.",
     "n": {
      "m": "Nc3",
      "why": "Develops and controls d5 and e4.",
      "r": [
       {
        "m": "e6",
        "w": 35,
        "why": "Black prepares ...d5.",
        "n": {
         "m": "e4",
         "why": "The Mikenas Attack: you take the center.",
         "r": [
          {
           "m": "d5",
           "w": 60,
           "why": "Black strikes back.",
           "n": {
            "m": "e5",
            "why": "Kicks the knight.",
            "r": [
             {
              "m": "d4",
              "w": 50,
              "why": "Black counterattacks your knight.",
              "n": {
               "m": "exf6",
               "why": "Take the knight.",
               "r": [
                {
                 "m": "dxc3",
                 "w": 100,
                 "why": "Black takes yours.",
                 "n": {
                  "m": "bxc3",
                  "why": "Recapture.",
                  "r": [
                   {
                    "m": "Qxf6",
                    "w": 100,
                    "why": "Black wins back the pawn.",
                    "n": {
                     "m": "d4",
                     "why": "Takes the center.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "Ne4",
              "w": 30,
              "why": "The knight jumps forward.",
              "n": {
               "m": "Nf3",
               "why": "Develops.",
               "r": []
              }
             },
             {
              "m": "Nfd7",
              "w": 20,
              "why": "The knight retreats.",
              "n": {
               "m": "d4",
               "why": "Takes the center.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "c5",
           "w": 40,
           "why": "Black hits the center from the side.",
           "n": {
            "m": "e5",
            "why": "Kicks the knight.",
            "r": [
             {
              "m": "Ng8",
              "w": 100,
              "why": "The knight goes home.",
              "n": {
               "m": "Nf3",
               "why": "Develops. d4 comes next.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "g6",
        "w": 35,
        "why": "Black fianchettoes.",
        "n": {
         "m": "g3",
         "why": "You fianchetto too.",
         "r": [
          {
           "m": "Bg7",
           "w": 70,
           "why": "Black develops.",
           "n": {
            "m": "Bg2",
            "why": "Your bishop takes the long diagonal.",
            "r": [
             {
              "m": "O-O",
              "w": 100,
              "why": "Black castles.",
              "n": {
               "m": "d4",
               "why": "Takes the center. You reach a fianchetto King's Indian with your pieces on good squares.",
               "r": [
                {
                 "m": "d6",
                 "w": 100,
                 "why": "Black develops.",
                 "n": {
                  "m": "Nf3",
                  "why": "Develops. Castle next.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "d5",
           "w": 30,
           "why": "Black strikes in the center.",
           "n": {
            "m": "cxd5",
            "why": "Take.",
            "r": [
             {
              "m": "Nxd5",
              "w": 100,
              "why": "Black recaptures.",
              "n": {
               "m": "Bg2",
               "why": "Your bishop hits d5.",
               "r": [
                {
                 "m": "Nb6",
                 "w": 50,
                 "why": "The knight retreats.",
                 "n": {
                  "m": "Nf3",
                  "why": "Develops.",
                  "r": []
                 }
                },
                {
                 "m": "Nxc3",
                 "w": 50,
                 "why": "Black trades.",
                 "n": {
                  "m": "bxc3",
                  "why": "Recapture. Your b-file opens.",
                  "r": [
                   {
                    "m": "Bg7",
                    "w": 100,
                    "why": "Black develops.",
                    "n": {
                     "m": "Rb1",
                     "why": "The rook takes the open b-file.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "e5",
        "w": 20,
        "why": "Black takes the center.",
        "n": {
         "m": "Nf3",
         "why": "Develops and hits e5.",
         "r": [
          {
           "m": "Nc6",
           "w": 100,
           "why": "The Four Knights.",
           "n": {
            "m": "g3",
            "why": "Your bishop will go to g2.",
            "r": []
           }
          }
         ]
        }
       },
       {
        "m": "c5",
        "w": 10,
        "why": "Black copies you.",
        "n": {
         "m": "g3",
         "why": "Your bishop will go to g2.",
         "r": []
        }
       }
      ]
     }
    },
    {
     "m": "c5",
     "w": 20,
     "why": "The Symmetrical English.",
     "n": {
      "m": "Nc3",
      "why": "Develops.",
      "r": [
       {
        "m": "Nc6",
        "w": 60,
        "why": "Black develops.",
        "n": {
         "m": "g3",
         "why": "Your bishop will go to g2.",
         "r": [
          {
           "m": "g6",
           "w": 100,
           "why": "Black fianchettoes.",
           "n": {
            "m": "Bg2",
            "why": "Your bishop takes the long diagonal.",
            "r": [
             {
              "m": "Bg7",
              "w": 100,
              "why": "Black does the same.",
              "n": {
               "m": "Nf3",
               "why": "Develops. Castle next.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "Nf6",
        "w": 40,
        "why": "Black develops.",
        "n": {
         "m": "g3",
         "why": "Your bishop will go to g2.",
         "r": [
          {
           "m": "d5",
           "w": 100,
           "why": "Black strikes in the center.",
           "n": {
            "m": "cxd5",
            "why": "Take.",
            "r": [
             {
              "m": "Nxd5",
              "w": 100,
              "why": "Black recaptures.",
              "n": {
               "m": "Bg2",
               "why": "Your bishop hits d5.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       }
      ]
     }
    },
    {
     "m": "e6",
     "w": 10,
     "why": "Black prepares ...d5.",
     "n": {
      "m": "Nc3",
      "why": "Develops.",
      "r": [
       {
        "m": "d5",
        "w": 100,
        "why": "Black takes the center.",
        "n": {
         "m": "d4",
         "why": "Reaches a Queen's Gambit Declined.",
         "r": []
        }
       }
      ]
     }
    },
    {
     "m": "g6",
     "w": 5,
     "why": "Black fianchettoes.",
     "n": {
      "m": "Nc3",
      "why": "Develops.",
      "r": [
       {
        "m": "Bg7",
        "w": 100,
        "why": "Black develops.",
        "n": {
         "m": "g3",
         "why": "Your bishop will go to g2.",
         "r": []
        }
       }
      ]
     }
    }
   ]
  }
 },
 {
  "id": "kia",
  "name": "King's Indian Attack",
  "side": "w",
  "group": "White, other first moves",
  "intro": "A system you can play against almost anything: Nf3, g3, Bg2, castle, d3, Nbd2 and e4. The plans stay the same from game to game, so you learn ideas rather than move orders. Later e5 and a kingside attack are typical. Covers 1...d5, 1...Nf6, 1...c5 and 1...g6.",
  "root": {
   "m": "Nf3",
   "why": "Develops and controls e5 and d4 without committing your pawns.",
   "r": [
    {
     "m": "d5",
     "w": 40,
     "why": "Black takes the center.",
     "n": {
      "m": "g3",
      "why": "Your bishop will go to g2.",
      "r": [
       {
        "m": "Nf6",
        "w": 50,
        "why": "Black develops.",
        "n": {
         "m": "Bg2",
         "why": "The fianchetto.",
         "r": [
          {
           "m": "e6",
           "w": 35,
           "why": "Black opens the f8 bishop.",
           "n": {
            "m": "O-O",
            "why": "Castle.",
            "r": [
             {
              "m": "Be7",
              "w": 100,
              "why": "Black develops.",
              "n": {
               "m": "d3",
               "why": "Prepares e4.",
               "r": [
                {
                 "m": "O-O",
                 "w": 100,
                 "why": "Black castles.",
                 "n": {
                  "m": "Nbd2",
                  "why": "Supports e4.",
                  "r": [
                   {
                    "m": "c5",
                    "w": 100,
                    "why": "Black takes queenside space.",
                    "n": {
                     "m": "e4",
                     "why": "The KIA break: you hit d5 and prepare e5.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "c6",
           "w": 35,
           "why": "Black prepares ...Bg4 or ...Bf5.",
           "n": {
            "m": "O-O",
            "why": "Castle.",
            "r": [
             {
              "m": "Bg4",
              "w": 100,
              "why": "Black pins the f3 knight.",
              "n": {
               "m": "d3",
               "why": "Prepares e4.",
               "r": [
                {
                 "m": "Nbd7",
                 "w": 100,
                 "why": "Black develops.",
                 "n": {
                  "m": "Nbd2",
                  "why": "Supports e4.",
                  "r": [
                   {
                    "m": "e5",
                    "w": 100,
                    "why": "Black takes the center.",
                    "n": {
                     "m": "e4",
                     "why": "Hits d5. Your bishop on g2 comes alive.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "g6",
           "w": 30,
           "why": "Black fianchettoes too.",
           "n": {
            "m": "O-O",
            "why": "Castle.",
            "r": [
             {
              "m": "Bg7",
              "w": 100,
              "why": "Black develops.",
              "n": {
               "m": "d3",
               "why": "Prepares e4.",
               "r": [
                {
                 "m": "O-O",
                 "w": 100,
                 "why": "Black castles.",
                 "n": {
                  "m": "Nbd2",
                  "why": "Supports e4.",
                  "r": [
                   {
                    "m": "c5",
                    "w": 100,
                    "why": "Black takes queenside space.",
                    "n": {
                     "m": "e4",
                     "why": "The KIA break.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "c5",
        "w": 30,
        "why": "Black takes queenside space.",
        "n": {
         "m": "Bg2",
         "why": "The fianchetto.",
         "r": [
          {
           "m": "Nc6",
           "w": 100,
           "why": "Black develops.",
           "n": {
            "m": "O-O",
            "why": "Castle.",
            "r": [
             {
              "m": "e6",
              "w": 100,
              "why": "Black opens the f8 bishop.",
              "n": {
               "m": "d3",
               "why": "Prepares e4.",
               "r": [
                {
                 "m": "Nf6",
                 "w": 100,
                 "why": "Black develops.",
                 "n": {
                  "m": "Nbd2",
                  "why": "Supports e4.",
                  "r": [
                   {
                    "m": "Be7",
                    "w": 100,
                    "why": "Black develops.",
                    "n": {
                     "m": "e4",
                     "why": "The KIA break.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "Bg4",
        "w": 20,
        "why": "Black pins your knight early.",
        "n": {
         "m": "Bg2",
         "why": "The fianchetto.",
         "r": [
          {
           "m": "Nd7",
           "w": 100,
           "why": "Black develops.",
           "n": {
            "m": "O-O",
            "why": "Castle.",
            "r": [
             {
              "m": "Ngf6",
              "w": 100,
              "why": "Black develops.",
              "n": {
               "m": "d3",
               "why": "Prepares e4.",
               "r": [
                {
                 "m": "e6",
                 "w": 100,
                 "why": "Black opens the f8 bishop.",
                 "n": {
                  "m": "Nbd2",
                  "why": "Supports e4.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       }
      ]
     }
    },
    {
     "m": "Nf6",
     "w": 35,
     "why": "Black develops too.",
     "n": {
      "m": "g3",
      "why": "Your bishop will go to g2.",
      "r": [
       {
        "m": "g6",
        "w": 50,
        "why": "Black fianchettoes.",
        "n": {
         "m": "Bg2",
         "why": "The fianchetto.",
         "r": [
          {
           "m": "Bg7",
           "w": 100,
           "why": "Black develops.",
           "n": {
            "m": "O-O",
            "why": "Castle.",
            "r": [
             {
              "m": "O-O",
              "w": 100,
              "why": "Black castles.",
              "n": {
               "m": "d3",
               "why": "Prepares e4.",
               "r": [
                {
                 "m": "d6",
                 "w": 100,
                 "why": "Black develops.",
                 "n": {
                  "m": "e4",
                  "why": "Takes the center.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "d5",
        "w": 30,
        "why": "Black takes the center.",
        "n": {
         "m": "Bg2",
         "why": "The fianchetto.",
         "r": [
          {
           "m": "e6",
           "w": 50,
           "why": "Black opens the f8 bishop.",
           "n": {
            "m": "O-O",
            "why": "Castle.",
            "r": [
             {
              "m": "Be7",
              "w": 100,
              "why": "Black develops.",
              "n": {
               "m": "d3",
               "why": "Prepares e4.",
               "r": [
                {
                 "m": "O-O",
                 "w": 100,
                 "why": "Black castles.",
                 "n": {
                  "m": "Nbd2",
                  "why": "Supports e4.",
                  "r": [
                   {
                    "m": "c5",
                    "w": 100,
                    "why": "Black takes queenside space.",
                    "n": {
                     "m": "e4",
                     "why": "The KIA break: you hit d5 and prepare e5.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "c6",
           "w": 50,
           "why": "Black prepares ...Bg4 or ...Bf5.",
           "n": {
            "m": "O-O",
            "why": "Castle.",
            "r": [
             {
              "m": "Bg4",
              "w": 100,
              "why": "Black pins the f3 knight.",
              "n": {
               "m": "d3",
               "why": "Prepares e4.",
               "r": [
                {
                 "m": "Nbd7",
                 "w": 100,
                 "why": "Black develops.",
                 "n": {
                  "m": "Nbd2",
                  "why": "Supports e4.",
                  "r": [
                   {
                    "m": "e5",
                    "w": 100,
                    "why": "Black takes the center.",
                    "n": {
                     "m": "e4",
                     "why": "Hits d5. Your bishop on g2 comes alive.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "c5",
        "w": 20,
        "why": "Black takes queenside space.",
        "n": {
         "m": "Bg2",
         "why": "The fianchetto.",
         "r": [
          {
           "m": "Nc6",
           "w": 100,
           "why": "Black develops.",
           "n": {
            "m": "O-O",
            "why": "Castle.",
            "r": [
             {
              "m": "g6",
              "w": 100,
              "why": "Black fianchettoes.",
              "n": {
               "m": "d3",
               "why": "Prepares e4.",
               "r": [
                {
                 "m": "Bg7",
                 "w": 100,
                 "why": "Black develops.",
                 "n": {
                  "m": "e4",
                  "why": "Takes the center.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       }
      ]
     }
    },
    {
     "m": "c5",
     "w": 15,
     "why": "Black takes d4 from the side.",
     "n": {
      "m": "g3",
      "why": "Your bishop will go to g2.",
      "r": [
       {
        "m": "Nc6",
        "w": 100,
        "why": "Black develops.",
        "n": {
         "m": "Bg2",
         "why": "The fianchetto.",
         "r": [
          {
           "m": "g6",
           "w": 100,
           "why": "Black fianchettoes.",
           "n": {
            "m": "O-O",
            "why": "Castle.",
            "r": [
             {
              "m": "Bg7",
              "w": 100,
              "why": "Black develops.",
              "n": {
               "m": "d3",
               "why": "Prepares e4.",
               "r": [
                {
                 "m": "Nf6",
                 "w": 100,
                 "why": "Black develops.",
                 "n": {
                  "m": "e4",
                  "why": "Takes the center.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       }
      ]
     }
    },
    {
     "m": "g6",
     "w": 10,
     "why": "Black fianchettoes.",
     "n": {
      "m": "g3",
      "why": "Your bishop will go to g2.",
      "r": [
       {
        "m": "Bg7",
        "w": 100,
        "why": "Black develops.",
        "n": {
         "m": "Bg2",
         "why": "The fianchetto. Castle, d3 and e4 come next.",
         "r": []
        }
       }
      ]
     }
    }
   ]
  }
 },
 {
  "id": "larsen",
  "name": "Nimzo-Larsen Attack (1.b3)",
  "side": "w",
  "group": "White, other first moves",
  "intro": "You open 1.b3 and put the bishop on b2, where it pressures e5 and the long diagonal. Against ...e5 you pin the c6 knight with Bb5 and hit e5 with f4. Against ...d5 you develop calmly (Nf3, e3, Be2) and hit the center from the side with c4. A complete White repertoire in one, and one most club players rarely face.",
  "root": {
   "m": "b3",
   "why": "The Nimzo-Larsen. Your bishop goes to b2 and aims down the long diagonal at e5 and g7, a setup most club players rarely face.",
   "r": [
    {
     "m": "e5",
     "w": 40,
     "why": "Black takes the center, right into the path of your b2 bishop.",
     "n": {
      "m": "Bb2",
      "why": "Hits e5 at once, so Black has to spend a move defending it.",
      "r": [
       {
        "m": "Nc6",
        "w": 70,
        "why": "The usual way to protect e5.",
        "n": {
         "m": "e3",
         "why": "Opens the f1 bishop and keeps the f4 push in reserve.",
         "r": [
          {
           "m": "d5",
           "w": 50,
           "why": "Black builds a big center.",
           "n": {
            "m": "Bb5",
            "why": "Pins the knight that guards e5, so your pressure on e5 grows.",
            "r": [
             {
              "m": "Bd6",
              "w": 100,
              "why": "Black guards e5 a second time.",
              "n": {
               "m": "f4",
               "why": "Hits e5 again. Nf3 comes next and adds one more attacker.",
               "r": [
                {
                 "m": "Qh4+",
                 "w": 50,
                 "why": "Black checks to loosen your kingside.",
                 "n": {
                  "m": "g3",
                  "why": "Blocks the check. The g3 pawn also covers your king after you castle.",
                  "r": [
                   {
                    "m": "Qe7",
                    "w": 100,
                    "why": "The queen steps back and keeps guarding e5.",
                    "n": {
                     "m": "Nf3",
                     "why": "Adds another attacker on e5. Castling comes next, and fxe5 can open the f-file for your rook.",
                     "r": [
                      {
                       "m": "f6",
                       "w": 50,
                       "why": "Black props up e5 with a pawn.",
                       "n": {
                        "m": "Nc3",
                        "why": "Develops and adds pressure on d5. Castling and fxe5 come next.",
                        "r": []
                       }
                      },
                      {
                       "m": "Bg4",
                       "w": 50,
                       "why": "Black pins your knight.",
                       "n": {
                        "m": "h3",
                        "why": "Asks the bishop at once: take on f3 and you get the bishop pair, or retreat and you keep the pin off.",
                        "r": []
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "f6",
                 "w": 50,
                 "why": "Black props up e5 with a pawn.",
                 "n": {
                  "m": "Ne2",
                  "why": "Develops where a ...e4 push can't kick the knight. Castling comes next, and fxe5 can open the f-file for your rook.",
                  "r": [
                   {
                    "m": "Ne7",
                    "w": 100,
                    "why": "Black develops behind the pawns.",
                    "n": {
                     "m": "O-O",
                     "why": "Castle. Then fxe5 or Nbc3 adds pressure on the center.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "Nf6",
           "w": 50,
           "why": "Black develops and eyes d5 and e4.",
           "n": {
            "m": "Bb5",
            "why": "Pins the knight that guards e5.",
            "r": [
             {
              "m": "Bd6",
              "w": 70,
              "why": "Black guards e5 with the bishop.",
              "n": {
               "m": "Ne2",
               "why": "Develops while keeping the f-pawn free. After castling, f4 or d4 hits the center.",
               "r": [
                {
                 "m": "O-O",
                 "w": 100,
                 "why": "Black castles.",
                 "n": {
                  "m": "O-O",
                  "why": "Castle. f4 or d4 can follow once your king is safe.",
                  "r": []
                 }
                }
               ]
              }
             },
             {
              "m": "d6",
              "w": 30,
              "why": "Black guards e5 with a pawn.",
              "n": {
               "m": "Ne2",
               "why": "Develops while keeping the f-pawn free, so f4 or d4 can come after castling.",
               "r": [
                {
                 "m": "Be7",
                 "w": 100,
                 "why": "Black gets ready to castle.",
                 "n": {
                  "m": "O-O",
                  "why": "Castle. Then d4 or f4 opens lines for your pieces.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "d6",
        "w": 30,
        "why": "Black guards e5 with a pawn instead.",
        "n": {
         "m": "e3",
         "why": "Opens the f1 bishop and keeps c4 and Nf3 ready.",
         "r": [
          {
           "m": "Nf6",
           "w": 100,
           "why": "Development.",
           "n": {
            "m": "c4",
            "why": "Takes space and controls d5. Nc3 and Nf3 follow.",
            "r": [
             {
              "m": "Be7",
              "w": 100,
              "why": "Black gets ready to castle.",
              "n": {
               "m": "Nc3",
               "why": "Develops toward d5.",
               "r": [
                {
                 "m": "O-O",
                 "w": 100,
                 "why": "Black castles.",
                 "n": {
                  "m": "Nf3",
                  "why": "Develops and hits e5. Be2 and castling come next.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       }
      ]
     }
    },
    {
     "m": "d5",
     "w": 28,
     "why": "Black takes the center with the queen's pawn.",
     "n": {
      "m": "Bb2",
      "why": "Your bishop takes the long diagonal before anything blocks it.",
      "r": [
       {
        "m": "Nf6",
        "w": 50,
        "why": "Natural development.",
        "n": {
         "m": "Nf3",
         "why": "Develops and controls e5, a square your bishop already eyes.",
         "r": [
          {
           "m": "e6",
           "w": 60,
           "why": "Solid: opens the f8 bishop.",
           "n": {
            "m": "e3",
            "why": "Opens the f1 bishop. Be2 and castling come next.",
            "r": [
             {
              "m": "c5",
              "w": 60,
              "why": "Black grabs more space.",
              "n": {
               "m": "Be2",
               "why": "Gets ready to castle. Then c4 hits Black's center from the side.",
               "r": [
                {
                 "m": "Nc6",
                 "w": 100,
                 "why": "Black develops.",
                 "n": {
                  "m": "O-O",
                  "why": "Castle. Then d4 or c4 challenges Black's center.",
                  "r": []
                 }
                }
               ]
              }
             },
             {
              "m": "Be7",
              "w": 40,
              "why": "Black gets ready to castle.",
              "n": {
               "m": "c4",
               "why": "Hits d5 from the side, like a Queen's Gambit with the colors reversed.",
               "r": [
                {
                 "m": "O-O",
                 "w": 100,
                 "why": "Black castles.",
                 "n": {
                  "m": "Nc3",
                  "why": "Develops and adds pressure on d5.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "Bf5",
           "w": 20,
           "why": "Black brings out the light bishop.",
           "n": {
            "m": "e3",
            "why": "Solid, and it frees your f1 bishop.",
            "r": [
             {
              "m": "e6",
              "w": 100,
              "why": "Supports d5.",
              "n": {
               "m": "c4",
               "why": "Hits d5 from the side. With Black's bishop gone from c8, b7 can become a target.",
               "r": [
                {
                 "m": "c6",
                 "w": 100,
                 "why": "Black shores up d5.",
                 "n": {
                  "m": "Be2",
                  "why": "Develops and gets ready to castle.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "c5",
           "w": 20,
           "why": "Black takes space on the queenside.",
           "n": {
            "m": "e3",
            "why": "Keeps your setup flexible. Be2 or Bb5+ comes next.",
            "r": [
             {
              "m": "Nc6",
              "w": 100,
              "why": "Black develops.",
              "n": {
               "m": "Bb5",
               "why": "Pins the knight and adds pressure on d4 and e5.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "c5",
        "w": 25,
        "why": "Black grabs space.",
        "n": {
         "m": "e3",
         "why": "Opens the f1 bishop so it can come to b5.",
         "r": [
          {
           "m": "Nc6",
           "w": 100,
           "why": "Development.",
           "n": {
            "m": "Bb5",
            "why": "Pins the knight and adds pressure on d4 and e5.",
            "r": [
             {
              "m": "Nf6",
              "w": 100,
              "why": "Black develops.",
              "n": {
               "m": "Nf3",
               "why": "Develops. Castling comes next, then Bxc6 or Ne5 when it helps.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "Bf5",
        "w": 25,
        "why": "Black brings the bishop out before ...e6.",
        "n": {
         "m": "e3",
         "why": "Opens your f1 bishop.",
         "r": [
          {
           "m": "e6",
           "w": 100,
           "why": "Supports d5.",
           "n": {
            "m": "Nf3",
            "why": "Develops. c4 comes next to hit d5.",
            "r": [
             {
              "m": "Nf6",
              "w": 100,
              "why": "Black develops.",
              "n": {
               "m": "c4",
               "why": "Hits d5 from the side.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       }
      ]
     }
    },
    {
     "m": "Nf6",
     "w": 14,
     "why": "Flexible development.",
     "n": {
      "m": "Bb2",
      "why": "Takes the long diagonal.",
      "r": [
       {
        "m": "g6",
        "w": 50,
        "why": "Black fianchettoes to fight your bishop.",
        "n": {
         "m": "c4",
         "why": "Takes space. g3 and Bg2 follow for a double fianchetto.",
         "r": [
          {
           "m": "Bg7",
           "w": 100,
           "why": "Black's bishop faces yours.",
           "n": {
            "m": "g3",
            "why": "Double fianchetto: both your bishops sweep the long diagonals.",
            "r": [
             {
              "m": "O-O",
              "w": 100,
              "why": "Black castles.",
              "n": {
               "m": "Bg2",
               "why": "Your second bishop takes the other long diagonal. Nf3 and castling come next.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "e6",
        "w": 50,
        "why": "Black keeps it solid.",
        "n": {
         "m": "e3",
         "why": "Opens your f1 bishop.",
         "r": [
          {
           "m": "d5",
           "w": 60,
           "why": "Black takes the center.",
           "n": {
            "m": "Nf3",
            "why": "Develops and controls e5, a square your bishop already eyes.",
            "r": [
             {
              "m": "c5",
              "w": 100,
              "why": "Black takes space.",
              "n": {
               "m": "Be2",
               "why": "Gets ready to castle. c4 or d4 comes next.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "b6",
           "w": 40,
           "why": "Black copies your fianchetto.",
           "n": {
            "m": "Nf3",
            "why": "Develops. c4 and Be2 follow.",
            "r": [
             {
              "m": "Bb7",
              "w": 100,
              "why": "The bishops face each other.",
              "n": {
               "m": "Be2",
               "why": "Gets ready to castle. c4 and d3 or d4 come next.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       }
      ]
     }
    },
    {
     "m": "c5",
     "w": 8,
     "why": "Black stakes out the queenside.",
     "n": {
      "m": "Bb2",
      "why": "Takes the long diagonal.",
      "r": [
       {
        "m": "Nc6",
        "w": 100,
        "why": "Development.",
        "n": {
         "m": "e3",
         "why": "Opens your bishop and prepares Bb5.",
         "r": [
          {
           "m": "e5",
           "w": 50,
           "why": "Black grabs the center.",
           "n": {
            "m": "Bb5",
            "why": "The same pin as in the 1...e5 lines: the knight that guards e5 can't move.",
            "r": [
             {
              "m": "d6",
              "w": 100,
              "why": "Black guards e5 with a pawn.",
              "n": {
               "m": "Ne2",
               "why": "Develops while keeping f4 ready. Castling comes next.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "Nf6",
           "w": 50,
           "why": "Development.",
           "n": {
            "m": "Nf3",
            "why": "Develops. Bb5 or Be2 comes next.",
            "r": [
             {
              "m": "e6",
              "w": 100,
              "why": "Black opens the f8 bishop.",
              "n": {
               "m": "Bb5",
               "why": "Pins the knight and eyes e5.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       }
      ]
     }
    },
    {
     "m": "g6",
     "w": 4,
     "why": "Black fianchettoes right away.",
     "n": {
      "m": "Bb2",
      "why": "Your bishop takes the long diagonal first, which makes ...Bg7 awkward for Black.",
      "r": [
       {
        "m": "Nf6",
        "w": 100,
        "why": "Blocks your bishop's view.",
        "n": {
         "m": "c4",
         "why": "Takes space on the queenside.",
         "r": [
          {
           "m": "Bg7",
           "w": 100,
           "why": "Black's bishop faces yours.",
           "n": {
            "m": "g3",
            "why": "Double fianchetto. Bg2, Nc3 and castling come next.",
            "r": [
             {
              "m": "O-O",
              "w": 100,
              "why": "Black castles.",
              "n": {
               "m": "Bg2",
               "why": "Your second bishop takes the other long diagonal.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       }
      ]
     }
    },
    {
     "m": "f5",
     "w": 3,
     "why": "A Dutch-style reply.",
     "n": {
      "m": "Bb2",
      "why": "Takes the long diagonal toward Black's kingside.",
      "r": [
       {
        "m": "Nf6",
        "w": 100,
        "why": "Black develops.",
        "n": {
         "m": "e3",
         "why": "Opens your f1 bishop. Nf3 and c4 follow.",
         "r": [
          {
           "m": "e6",
           "w": 100,
           "why": "Black opens the f8 bishop.",
           "n": {
            "m": "Nf3",
            "why": "Develops and controls e5.",
            "r": []
           }
          }
         ]
        }
       }
      ]
     }
    },
    {
     "m": "e6",
     "w": 3,
     "why": "A quiet start.",
     "n": {
      "m": "Bb2",
      "why": "Takes the long diagonal.",
      "r": [
       {
        "m": "d5",
        "w": 100,
        "why": "Black takes the center.",
        "n": {
         "m": "e3",
         "why": "Opens your f1 bishop.",
         "r": [
          {
           "m": "Nf6",
           "w": 100,
           "why": "Black develops.",
           "n": {
            "m": "Nf3",
            "why": "The same setup as against 1...d5. Be2 and castling come next.",
            "r": []
           }
          }
         ]
        }
       }
      ]
     }
    }
   ]
  }
 },
 {
  "id": "reti",
  "name": "Réti Opening",
  "side": "w",
  "group": "White, other first moves",
  "intro": "You start with 1.Nf3 and follow with c4, attacking Black's center from the side instead of occupying it. Flexible and hypermodern, it often leads to quiet positions where your fianchettoed bishop does the work. Covers 1...d5, 1...Nf6, 1...c5 and 1...g6.",
  "root": {
   "m": "Nf3",
   "why": "Develops and controls e5 and d4 without committing your pawns.",
   "r": [
    {
     "m": "d5",
     "w": 40,
     "why": "Black takes the center.",
     "n": {
      "m": "c4",
      "why": "The Réti: you hit d5 from the side.",
      "r": [
       {
        "m": "d4",
        "w": 25,
        "why": "Black pushes past and gains space.",
        "n": {
         "m": "e3",
         "why": "Hits d4 at once.",
         "r": [
          {
           "m": "Nc6",
           "w": 50,
           "why": "Black defends d4.",
           "n": {
            "m": "exd4",
            "why": "Take.",
            "r": [
             {
              "m": "Nxd4",
              "w": 100,
              "why": "Black recaptures with the knight.",
              "n": {
               "m": "Nxd4",
               "why": "Trade knights.",
               "r": [
                {
                 "m": "Qxd4",
                 "w": 100,
                 "why": "Black recaptures with the queen.",
                 "n": {
                  "m": "Nc3",
                  "why": "Develops with tempo on the queen.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "c5",
           "w": 50,
           "why": "Black supports d4.",
           "n": {
            "m": "exd4",
            "why": "Take.",
            "r": [
             {
              "m": "cxd4",
              "w": 100,
              "why": "Black recaptures.",
              "n": {
               "m": "d3",
               "why": "Holds e4 and opens the c1 bishop. g3 and Bg2 come next.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "e6",
        "w": 25,
        "why": "Black holds d5.",
        "n": {
         "m": "g3",
         "why": "Your bishop will go to g2.",
         "r": [
          {
           "m": "Nf6",
           "w": 100,
           "why": "Black develops.",
           "n": {
            "m": "Bg2",
            "why": "The fianchetto.",
            "r": [
             {
              "m": "Be7",
              "w": 100,
              "why": "Black develops.",
              "n": {
               "m": "O-O",
               "why": "Castle.",
               "r": [
                {
                 "m": "O-O",
                 "w": 100,
                 "why": "Black castles.",
                 "n": {
                  "m": "b3",
                  "why": "A double fianchetto: Bb2 comes next.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "c6",
        "w": 25,
        "why": "Black holds d5 with the c-pawn.",
        "n": {
         "m": "b3",
         "why": "Prepares Bb2.",
         "r": [
          {
           "m": "Nf6",
           "w": 100,
           "why": "Black develops.",
           "n": {
            "m": "g3",
            "why": "Your other bishop goes to g2.",
            "r": [
             {
              "m": "Bf5",
              "w": 100,
              "why": "Black develops outside the pawn chain.",
              "n": {
               "m": "Bg2",
               "why": "The fianchetto.",
               "r": [
                {
                 "m": "e6",
                 "w": 100,
                 "why": "Black opens the f8 bishop.",
                 "n": {
                  "m": "O-O",
                  "why": "Castle.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "dxc4",
        "w": 25,
        "why": "Black takes the pawn.",
        "n": {
         "m": "e3",
         "why": "Opens your f1 bishop to win the pawn back.",
         "r": [
          {
           "m": "Nf6",
           "w": 100,
           "why": "Black develops.",
           "n": {
            "m": "Bxc4",
            "why": "Pawn regained.",
            "r": [
             {
              "m": "e6",
              "w": 100,
              "why": "Black opens the f8 bishop.",
              "n": {
               "m": "O-O",
               "why": "Castle.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       }
      ]
     }
    },
    {
     "m": "Nf6",
     "w": 35,
     "why": "Black develops too.",
     "n": {
      "m": "c4",
      "why": "Takes space.",
      "r": [
       {
        "m": "g6",
        "w": 40,
        "why": "Black fianchettoes.",
        "n": {
         "m": "g3",
         "why": "You fianchetto too.",
         "r": [
          {
           "m": "Bg7",
           "w": 100,
           "why": "Black develops.",
           "n": {
            "m": "Bg2",
            "why": "Your bishop takes the long diagonal.",
            "r": [
             {
              "m": "O-O",
              "w": 100,
              "why": "Black castles.",
              "n": {
               "m": "O-O",
               "why": "Castle.",
               "r": [
                {
                 "m": "d6",
                 "w": 100,
                 "why": "Black develops.",
                 "n": {
                  "m": "Nc3",
                  "why": "Develops. d4 or d3 come next.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "e6",
        "w": 35,
        "why": "Black opens the f8 bishop.",
        "n": {
         "m": "g3",
         "why": "Your bishop will go to g2.",
         "r": [
          {
           "m": "d5",
           "w": 100,
           "why": "Black takes the center.",
           "n": {
            "m": "Bg2",
            "why": "The fianchetto.",
            "r": [
             {
              "m": "Be7",
              "w": 100,
              "why": "Black develops.",
              "n": {
               "m": "O-O",
               "why": "Castle.",
               "r": [
                {
                 "m": "O-O",
                 "w": 100,
                 "why": "Black castles.",
                 "n": {
                  "m": "b3",
                  "why": "A double fianchetto: Bb2 comes next.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "c5",
        "w": 25,
        "why": "Black copies you.",
        "n": {
         "m": "Nc3",
         "why": "Develops.",
         "r": [
          {
           "m": "Nc6",
           "w": 100,
           "why": "Black develops.",
           "n": {
            "m": "g3",
            "why": "Your bishop will go to g2.",
            "r": []
           }
          }
         ]
        }
       }
      ]
     }
    },
    {
     "m": "c5",
     "w": 15,
     "why": "Black takes d4 from the side.",
     "n": {
      "m": "c4",
      "why": "A symmetrical English.",
      "r": [
       {
        "m": "Nc6",
        "w": 60,
        "why": "Black develops.",
        "n": {
         "m": "Nc3",
         "why": "Develops.",
         "r": [
          {
           "m": "g6",
           "w": 100,
           "why": "Black fianchettoes.",
           "n": {
            "m": "g3",
            "why": "You fianchetto too.",
            "r": [
             {
              "m": "Bg7",
              "w": 100,
              "why": "Black develops.",
              "n": {
               "m": "Bg2",
               "why": "Your bishop takes the long diagonal.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "Nf6",
        "w": 40,
        "why": "Black develops.",
        "n": {
         "m": "Nc3",
         "why": "Develops.",
         "r": []
        }
       }
      ]
     }
    },
    {
     "m": "g6",
     "w": 10,
     "why": "Black fianchettoes.",
     "n": {
      "m": "c4",
      "why": "Takes space.",
      "r": [
       {
        "m": "Bg7",
        "w": 100,
        "why": "Black develops.",
        "n": {
         "m": "Nc3",
         "why": "Develops. e4 or d4 can follow.",
         "r": []
        }
       }
      ]
     }
    }
   ]
  }
 },
 {
  "id": "alekhine",
  "name": "Alekhine Defense",
  "side": "b",
  "group": "Black vs 1.e4",
  "intro": "You attack e4 with your knight at once and invite White's pawns forward. The big center can become a target, and most opponents know little theory here. Covers the Modern (4.Nf3), the Four Pawns, the Exchange, and White's early sidesteps.",
  "root": {
   "r": [
    {
     "m": "e4",
     "w": 100,
     "why": "White opens with the king's pawn.",
     "n": {
      "m": "Nf6",
      "why": "The Alekhine: you attack e4 with your knight right away.",
      "r": [
       {
        "m": "e5",
        "w": 80,
        "why": "White chases the knight.",
        "n": {
         "m": "Nd5",
         "why": "The knight finds a central square.",
         "r": [
          {
           "m": "d4",
           "w": 80,
           "why": "White takes more center.",
           "n": {
            "m": "d6",
            "why": "Hit the e5 pawn at once.",
            "r": [
             {
              "m": "Nf3",
              "w": 50,
              "why": "The Modern Variation: White develops calmly.",
              "n": {
               "m": "Bg4",
               "why": "Pins the knight that guards e5 and d4.",
               "r": [
                {
                 "m": "Be2",
                 "w": 60,
                 "why": "White unpins.",
                 "n": {
                  "m": "e6",
                  "why": "Opens the f8 bishop and supports the d5 knight.",
                  "r": [
                   {
                    "m": "O-O",
                    "w": 100,
                    "why": "White castles.",
                    "n": {
                     "m": "Be7",
                     "why": "Develops and gets ready to castle.",
                     "r": [
                      {
                       "m": "h3",
                       "w": 60,
                       "why": "White asks the bishop.",
                       "n": {
                        "m": "Bh5",
                        "why": "Keep the pin.",
                        "r": [
                         {
                          "m": "c4",
                          "w": 100,
                          "why": "White kicks the d5 knight.",
                          "n": {
                           "m": "Nb6",
                           "why": "The knight retreats, eyeing c4 and d5.",
                           "r": []
                          }
                         }
                        ]
                       }
                      },
                      {
                       "m": "c4",
                       "w": 40,
                       "why": "White kicks the knight first.",
                       "n": {
                        "m": "Nb6",
                        "why": "The knight retreats.",
                        "r": [
                         {
                          "m": "Nc3",
                          "w": 100,
                          "why": "White develops.",
                          "n": {
                           "m": "O-O",
                           "why": "Castle.",
                           "r": []
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "h3",
                 "w": 25,
                 "why": "White asks the bishop at once.",
                 "n": {
                  "m": "Bxf3",
                  "why": "Give up the bishop to weaken White's grip on e5.",
                  "r": [
                   {
                    "m": "Qxf3",
                    "w": 100,
                    "why": "White recaptures.",
                    "n": {
                     "m": "dxe5",
                     "why": "Take on e5.",
                     "r": [
                      {
                       "m": "dxe5",
                       "w": 100,
                       "why": "White recaptures.",
                       "n": {
                        "m": "e6",
                        "why": "Opens the f8 bishop and covers d5.",
                        "r": []
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "c4",
                 "w": 15,
                 "why": "White kicks the knight.",
                 "n": {
                  "m": "Nb6",
                  "why": "The knight retreats.",
                  "r": [
                   {
                    "m": "Be2",
                    "w": 100,
                    "why": "White unpins.",
                    "n": {
                     "m": "e6",
                     "why": "Opens the f8 bishop.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "c4",
              "w": 40,
              "why": "White kicks the knight.",
              "n": {
               "m": "Nb6",
               "why": "The knight retreats.",
               "r": [
                {
                 "m": "exd6",
                 "w": 60,
                 "why": "The Exchange Variation.",
                 "n": {
                  "m": "cxd6",
                  "why": "Recapture toward the center.",
                  "r": [
                   {
                    "m": "Nc3",
                    "w": 100,
                    "why": "White develops.",
                    "n": {
                     "m": "g6",
                     "why": "Fianchetto. Your bishop will hit d4.",
                     "r": [
                      {
                       "m": "Be3",
                       "w": 60,
                       "why": "White guards d4.",
                       "n": {
                        "m": "Bg7",
                        "why": "Develops.",
                        "r": [
                         {
                          "m": "Rc1",
                          "w": 100,
                          "why": "The rook eyes the c-file.",
                          "n": {
                           "m": "O-O",
                           "why": "Castle.",
                           "r": []
                          }
                         }
                        ]
                       }
                      },
                      {
                       "m": "h3",
                       "w": 40,
                       "why": "White keeps your pieces off g4.",
                       "n": {
                        "m": "Bg7",
                        "why": "Develops.",
                        "r": [
                         {
                          "m": "Nf3",
                          "w": 100,
                          "why": "White develops.",
                          "n": {
                           "m": "O-O",
                           "why": "Castle.",
                           "r": []
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "f4",
                 "w": 40,
                 "why": "The Four Pawns Attack: a huge center.",
                 "n": {
                  "m": "dxe5",
                  "why": "Take, so you can hit the center at once.",
                  "r": [
                   {
                    "m": "fxe5",
                    "w": 100,
                    "why": "White recaptures.",
                    "n": {
                     "m": "Nc6",
                     "why": "Develops and hits e5.",
                     "r": [
                      {
                       "m": "Be3",
                       "w": 100,
                       "why": "White guards d4.",
                       "n": {
                        "m": "Bf5",
                        "why": "Develops outside the pawn chain.",
                        "r": [
                         {
                          "m": "Nc3",
                          "w": 100,
                          "why": "White develops.",
                          "n": {
                           "m": "e6",
                           "why": "Opens the f8 bishop.",
                           "r": [
                            {
                             "m": "Nf3",
                             "w": 100,
                             "why": "White develops.",
                             "n": {
                              "m": "Be7",
                              "why": "Develops and gets ready to castle.",
                              "r": []
                             }
                            }
                           ]
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "Bc4",
              "w": 10,
              "why": "White develops and hits d5.",
              "n": {
               "m": "Nb6",
               "why": "Hits the bishop.",
               "r": [
                {
                 "m": "Bb3",
                 "w": 100,
                 "why": "The bishop retreats.",
                 "n": {
                  "m": "dxe5",
                  "why": "Take on e5.",
                  "r": [
                   {
                    "m": "Qh5",
                    "w": 100,
                    "why": "White threatens f7.",
                    "n": {
                     "m": "e6",
                     "why": "Covers f7.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "c4",
           "w": 10,
           "why": "White kicks the knight at once.",
           "n": {
            "m": "Nb6",
            "why": "The knight retreats.",
            "r": [
             {
              "m": "c5",
              "w": 60,
              "why": "White chases it again.",
              "n": {
               "m": "Nd5",
               "why": "The knight goes back to d5.",
               "r": [
                {
                 "m": "Nc3",
                 "w": 100,
                 "why": "White offers a trade.",
                 "n": {
                  "m": "e6",
                  "why": "Opens the f8 bishop and supports d5.",
                  "r": []
                 }
                }
               ]
              }
             },
             {
              "m": "d4",
              "w": 40,
              "why": "White takes the center.",
              "n": {
               "m": "d6",
               "why": "Hit e5. Back to the Exchange and Four Pawns lines.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "Nc3",
           "w": 10,
           "why": "White offers a trade.",
           "n": {
            "m": "Nxc3",
            "why": "Trade.",
            "r": [
             {
              "m": "dxc3",
              "w": 60,
              "why": "White recaptures and opens lines.",
              "n": {
               "m": "d6",
               "why": "Hit e5.",
               "r": []
              }
             },
             {
              "m": "bxc3",
              "w": 40,
              "why": "White recaptures toward the center.",
              "n": {
               "m": "d6",
               "why": "Hit e5.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "Nc3",
        "w": 15,
        "why": "White guards e4.",
        "n": {
         "m": "d5",
         "why": "Strike in the center.",
         "r": [
          {
           "m": "e5",
           "w": 50,
           "why": "White kicks the knight.",
           "n": {
            "m": "Nfd7",
            "why": "The knight retreats. ...e6 and ...c5 come next, as in a French.",
            "r": [
             {
              "m": "d4",
              "w": 100,
              "why": "White takes the center.",
              "n": {
               "m": "e6",
               "why": "Supports d5.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "exd5",
           "w": 50,
           "why": "White takes.",
           "n": {
            "m": "Nxd5",
            "why": "Recapture.",
            "r": [
             {
              "m": "Bc4",
              "w": 50,
              "why": "White hits the knight.",
              "n": {
               "m": "Nb6",
               "why": "The knight retreats with tempo.",
               "r": [
                {
                 "m": "Bb3",
                 "w": 100,
                 "why": "The bishop retreats.",
                 "n": {
                  "m": "Nc6",
                  "why": "Develops.",
                  "r": []
                 }
                }
               ]
              }
             },
             {
              "m": "Nxd5",
              "w": 50,
              "why": "White trades.",
              "n": {
               "m": "Qxd5",
               "why": "Recapture.",
               "r": [
                {
                 "m": "d4",
                 "w": 100,
                 "why": "White takes the center.",
                 "n": {
                  "m": "Nc6",
                  "why": "Develops with pressure on d4.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "d3",
        "w": 5,
        "why": "White guards e4.",
        "n": {
         "m": "e5",
         "why": "Take the center.",
         "r": []
        }
       }
      ]
     }
    }
   ]
  }
 },
 {
  "id": "caro",
  "name": "Caro-Kann Defense",
  "side": "b",
  "group": "Black vs 1.e4",
  "intro": "You meet 1.e4 with ...c6 and ...d5. Unlike the French, your light-squared bishop gets out before ...e6. A very solid choice. Covers the Classical, the Advance, the Exchange and Panov, and the Two Knights.",
  "root": {
   "r": [
    {
     "m": "e4",
     "w": 100,
     "why": "White opens with the king's pawn.",
     "n": {
      "m": "c6",
      "why": "The Caro-Kann: you prepare ...d5 with a pawn behind it.",
      "r": [
       {
        "m": "d4",
        "w": 90,
        "why": "White takes the full center.",
        "n": {
         "m": "d5",
         "why": "Hits e4.",
         "r": [
          {
           "m": "Nc3",
           "w": 35,
           "why": "White defends e4 with the knight.",
           "n": {
            "m": "dxe4",
            "why": "Take. Your bishop gets out next.",
            "r": [
             {
              "m": "Nxe4",
              "w": 100,
              "why": "White recaptures.",
              "n": {
               "m": "Bf5",
               "why": "The Classical: the bishop develops and hits the knight.",
               "r": [
                {
                 "m": "Ng3",
                 "w": 100,
                 "why": "The knight hits your bishop.",
                 "n": {
                  "m": "Bg6",
                  "why": "The bishop stays on the diagonal.",
                  "r": [
                   {
                    "m": "h4",
                    "w": 70,
                    "why": "White threatens h5 to trap the bishop.",
                    "n": {
                     "m": "h6",
                     "why": "Gives the bishop a retreat on h7.",
                     "r": [
                      {
                       "m": "Nf3",
                       "w": 100,
                       "why": "White develops.",
                       "n": {
                        "m": "Nd7",
                        "why": "Develops and controls e5.",
                        "r": [
                         {
                          "m": "h5",
                          "w": 100,
                          "why": "White gains more space.",
                          "n": {
                           "m": "Bh7",
                           "why": "The bishop is safe on h7.",
                           "r": []
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   },
                   {
                    "m": "Nf3",
                    "w": 30,
                    "why": "White develops.",
                    "n": {
                     "m": "Nd7",
                     "why": "Develops and controls e5.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "Nd2",
           "w": 15,
           "why": "Another way to defend e4.",
           "n": {
            "m": "dxe4",
            "why": "Take. Your bishop gets out next.",
            "r": [
             {
              "m": "Nxe4",
              "w": 100,
              "why": "White recaptures.",
              "n": {
               "m": "Bf5",
               "why": "The bishop develops and hits the knight.",
               "r": [
                {
                 "m": "Ng3",
                 "w": 100,
                 "why": "The knight hits your bishop.",
                 "n": {
                  "m": "Bg6",
                  "why": "Back into the Classical lines.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "e5",
           "w": 30,
           "why": "The Advance: White grabs space.",
           "n": {
            "m": "Bf5",
            "why": "The bishop gets out before ...e6 closes it in.",
            "r": [
             {
              "m": "Nf3",
              "w": 55,
              "why": "White develops quietly.",
              "n": {
               "m": "e6",
               "why": "Opens the f8 bishop.",
               "r": [
                {
                 "m": "Be2",
                 "w": 100,
                 "why": "White develops.",
                 "n": {
                  "m": "c5",
                  "why": "Hits the base of White's center.",
                  "r": []
                 }
                }
               ]
              }
             },
             {
              "m": "Nc3",
              "w": 25,
              "why": "White prepares g4 to chase your bishop.",
              "n": {
               "m": "e6",
               "why": "Opens the f8 bishop.",
               "r": [
                {
                 "m": "g4",
                 "w": 100,
                 "why": "White chases the bishop.",
                 "n": {
                  "m": "Bg6",
                  "why": "The bishop stays on the diagonal.",
                  "r": [
                   {
                    "m": "Nge2",
                    "w": 100,
                    "why": "White develops and supports f4.",
                    "n": {
                     "m": "c5",
                     "why": "Hits the base of White's center.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "h4",
              "w": 20,
              "why": "White threatens g4 and h5 to trap the bishop.",
              "n": {
               "m": "h5",
               "why": "Stops White's h-pawn from going further.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "exd5",
           "w": 20,
           "why": "The Exchange: White simplifies.",
           "n": {
            "m": "cxd5",
            "why": "Recapture with a pawn and keep a central pawn.",
            "r": [
             {
              "m": "Bd3",
              "w": 70,
              "why": "White develops.",
              "n": {
               "m": "Nc6",
               "why": "Develops and hits d4.",
               "r": [
                {
                 "m": "c3",
                 "w": 100,
                 "why": "White supports d4.",
                 "n": {
                  "m": "Nf6",
                  "why": "Develops.",
                  "r": [
                   {
                    "m": "Bf4",
                    "w": 100,
                    "why": "White develops.",
                    "n": {
                     "m": "Bg4",
                     "why": "Your bishop gets out before ...e6.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "c4",
              "w": 30,
              "why": "The Panov Attack: White hits d5.",
              "n": {
               "m": "Nf6",
               "why": "Defends d5.",
               "r": [
                {
                 "m": "Nc3",
                 "w": 100,
                 "why": "White adds pressure on d5.",
                 "n": {
                  "m": "e6",
                  "why": "Defends d5 solidly and opens the f8 bishop.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "Nc3",
        "w": 10,
        "why": "The Two Knights: White develops first.",
        "n": {
         "m": "d5",
         "why": "Hits e4.",
         "r": [
          {
           "m": "Nf3",
           "w": 100,
           "why": "White develops.",
           "n": {
            "m": "Bg4",
            "why": "Pins the f3 knight.",
            "r": []
           }
          }
         ]
        }
       }
      ]
     }
    }
   ]
  }
 },
 {
  "id": "french",
  "name": "French Defense",
  "side": "b",
  "group": "Black vs 1.e4",
  "intro": "You meet 1.e4 with ...e6 and ...d5, accepting a cramped game for a very solid one. White usually builds a pawn chain with e5, and you hit its base with ...c5 and ...f6. Covers the Classical, Steinitz, Advance, Exchange and Tarrasch lines.",
  "root": {
   "r": [
    {
     "m": "e4",
     "w": 100,
     "why": "White opens with the king's pawn.",
     "n": {
      "m": "e6",
      "why": "The French: you prepare ...d5 with a pawn behind it.",
      "r": [
       {
        "m": "d4",
        "w": 95,
        "why": "White takes the full center.",
        "n": {
         "m": "d5",
         "why": "Strikes at e4 right away.",
         "r": [
          {
           "m": "Nc3",
           "w": 40,
           "why": "White defends e4 with the knight.",
           "n": {
            "m": "Nf6",
            "why": "The Classical: you hit e4 again.",
            "r": [
             {
              "m": "Bg5",
              "w": 50,
              "why": "White pins the knight that hits e4.",
              "n": {
               "m": "Be7",
               "why": "Breaks the pin.",
               "r": [
                {
                 "m": "e5",
                 "w": 100,
                 "why": "White kicks the knight.",
                 "n": {
                  "m": "Nfd7",
                  "why": "The knight drops back and gets ready for ...c5.",
                  "r": [
                   {
                    "m": "Bxe7",
                    "w": 100,
                    "why": "White trades bishops.",
                    "n": {
                     "m": "Qxe7",
                     "why": "Recapture with the queen.",
                     "r": [
                      {
                       "m": "f4",
                       "w": 100,
                       "why": "White props up e5.",
                       "n": {
                        "m": "O-O",
                        "why": "Castle first. ...c5 comes next to hit d4.",
                        "r": [
                         {
                          "m": "Nf3",
                          "w": 100,
                          "why": "White develops.",
                          "n": {
                           "m": "c5",
                           "why": "Hits the base of White's pawn chain.",
                           "r": []
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "e5",
              "w": 50,
              "why": "The Steinitz: White kicks the knight at once.",
              "n": {
               "m": "Nfd7",
               "why": "The knight drops back and gets ready for ...c5.",
               "r": [
                {
                 "m": "f4",
                 "w": 100,
                 "why": "White props up e5.",
                 "n": {
                  "m": "c5",
                  "why": "Hits the base of White's pawn chain.",
                  "r": [
                   {
                    "m": "Nf3",
                    "w": 100,
                    "why": "White develops and covers d4.",
                    "n": {
                     "m": "Nc6",
                     "why": "Adds pressure on d4.",
                     "r": [
                      {
                       "m": "Be3",
                       "w": 100,
                       "why": "White defends d4 again.",
                       "n": {
                        "m": "cxd4",
                        "why": "Open the c-file.",
                        "r": [
                         {
                          "m": "Nxd4",
                          "w": 100,
                          "why": "White recaptures.",
                          "n": {
                           "m": "Bc5",
                           "why": "Pins the knight to the e3 bishop and adds pressure on d4.",
                           "r": []
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "e5",
           "w": 25,
           "why": "The Advance: White grabs space at once.",
           "n": {
            "m": "c5",
            "why": "Hits the base of White's chain right away.",
            "r": [
             {
              "m": "c3",
              "w": 100,
              "why": "White supports d4.",
              "n": {
               "m": "Nc6",
               "why": "Adds pressure on d4.",
               "r": [
                {
                 "m": "Nf3",
                 "w": 100,
                 "why": "White defends d4 again.",
                 "n": {
                  "m": "Qb6",
                  "why": "A third attacker on d4, and the queen eyes b2.",
                  "r": [
                   {
                    "m": "a3",
                    "w": 40,
                    "why": "White prepares b4 to gain queenside space.",
                    "n": {
                     "m": "c4",
                     "why": "Closes the queenside, so b4 can't open lines.",
                     "r": []
                    }
                   },
                   {
                    "m": "Bd3",
                    "w": 30,
                    "why": "White develops toward your king.",
                    "n": {
                     "m": "cxd4",
                     "why": "Take, so White's d4 pawn is short of defenders.",
                     "r": [
                      {
                       "m": "cxd4",
                       "w": 100,
                       "why": "White recaptures.",
                       "n": {
                        "m": "Bd7",
                        "why": "Develop, and keep d4 under fire. Taking it now runs into Bb5+ tricks.",
                        "r": []
                       }
                      }
                     ]
                    }
                   },
                   {
                    "m": "Be2",
                    "w": 30,
                    "why": "White develops quietly.",
                    "n": {
                     "m": "cxd4",
                     "why": "Open the c-file.",
                     "r": [
                      {
                       "m": "cxd4",
                       "w": 100,
                       "why": "White recaptures.",
                       "n": {
                        "m": "Nh6",
                        "why": "The knight heads for f5 to hit d4 once more.",
                        "r": []
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "exd5",
           "w": 20,
           "why": "The Exchange: White simplifies.",
           "n": {
            "m": "exd5",
            "why": "Recapture. Your c8 bishop is free now.",
            "r": [
             {
              "m": "Bd3",
              "w": 60,
              "why": "White develops.",
              "n": {
               "m": "Nc6",
               "why": "Develops and hits d4.",
               "r": [
                {
                 "m": "c3",
                 "w": 100,
                 "why": "White supports d4.",
                 "n": {
                  "m": "Bd6",
                  "why": "Develop, then castle.",
                  "r": []
                 }
                }
               ]
              }
             },
             {
              "m": "Nf3",
              "w": 40,
              "why": "White develops.",
              "n": {
               "m": "Bd6",
               "why": "Develop, then castle.",
               "r": [
                {
                 "m": "Bd3",
                 "w": 100,
                 "why": "White develops.",
                 "n": {
                  "m": "Ne7",
                  "why": "The knight goes to e7, keeping the f-pawn free.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "Nd2",
           "w": 15,
           "why": "The Tarrasch: White keeps c3 free for a pawn.",
           "n": {
            "m": "c5",
            "why": "Hits d4 right away.",
            "r": [
             {
              "m": "exd5",
              "w": 70,
              "why": "White opens the center.",
              "n": {
               "m": "Qxd5",
               "why": "Recapture with the queen. You avoid an isolated pawn.",
               "r": [
                {
                 "m": "Ngf3",
                 "w": 100,
                 "why": "White develops.",
                 "n": {
                  "m": "cxd4",
                  "why": "Trade off White's center.",
                  "r": [
                   {
                    "m": "Bc4",
                    "w": 100,
                    "why": "White hits your queen.",
                    "n": {
                     "m": "Qd6",
                     "why": "The queen steps back. ...Nf6 and ...Be7 come next.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "Ngf3",
              "w": 30,
              "why": "White develops.",
              "n": {
               "m": "cxd4",
               "why": "Trade off White's center.",
               "r": [
                {
                 "m": "exd5",
                 "w": 100,
                 "why": "White takes on d5.",
                 "n": {
                  "m": "Qxd5",
                  "why": "Recapture with the queen. ...Nc6 and ...Nf6 come next.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "d3",
        "w": 5,
        "why": "The King's Indian Attack: White plays a slow setup.",
        "n": {
         "m": "d5",
         "why": "Takes the center.",
         "r": [
          {
           "m": "Nd2",
           "w": 100,
           "why": "White supports e4.",
           "n": {
            "m": "Nf6",
            "why": "Develops. ...c5, ...Nc6 and ...Be7 follow.",
            "r": []
           }
          }
         ]
        }
       }
      ]
     }
    }
   ]
  }
 },
 {
  "id": "petroff",
  "name": "Petroff Defense",
  "side": "b",
  "group": "Black vs 1.e4",
  "intro": "After 1.e4 e5 2.Nf3 you counterattack e4 with 2...Nf6 instead of defending e5. One of the most solid answers to 1.e4, with a reputation for holding the balance at the highest level. Covers 3.Nxe5, 3.d4, 3.Nc3 and 3.Bc4, plus White's other second moves (Vienna, Bishop's Opening, Center Game, King's Gambit).",
  "root": {
   "r": [
    {
     "m": "e4",
     "w": 100,
     "why": "White opens with the king's pawn.",
     "n": {
      "m": "e5",
      "why": "You take an equal share of the center.",
      "r": [
       {
        "m": "Nf3",
        "w": 80,
        "why": "White develops and attacks e5.",
        "n": {
         "m": "Nf6",
         "why": "The Petroff: you counterattack e4 instead of defending e5.",
         "r": [
          {
           "m": "Nxe5",
           "w": 70,
           "why": "White takes the pawn.",
           "n": {
            "m": "d6",
            "why": "Kick the knight first. Taking on e4 at once would run into Qe2.",
            "r": [
             {
              "m": "Nf3",
              "w": 75,
              "why": "The knight retreats.",
              "n": {
               "m": "Nxe4",
               "why": "Now take back the pawn.",
               "r": [
                {
                 "m": "d4",
                 "w": 50,
                 "why": "White takes the center.",
                 "n": {
                  "m": "d5",
                  "why": "Supports your e4 knight.",
                  "r": [
                   {
                    "m": "Bd3",
                    "w": 100,
                    "why": "White develops and hits e4.",
                    "n": {
                     "m": "Nc6",
                     "why": "Develops and hits d4.",
                     "r": [
                      {
                       "m": "O-O",
                       "w": 100,
                       "why": "White castles.",
                       "n": {
                        "m": "Be7",
                        "why": "Develops and gets ready to castle.",
                        "r": [
                         {
                          "m": "c4",
                          "w": 60,
                          "why": "White attacks your center.",
                          "n": {
                           "m": "Nb4",
                           "why": "Hits the d3 bishop.",
                           "r": [
                            {
                             "m": "Be2",
                             "w": 100,
                             "why": "The bishop keeps an eye on e4 and c4.",
                             "n": {
                              "m": "O-O",
                              "why": "Castle.",
                              "r": []
                             }
                            }
                           ]
                          }
                         },
                         {
                          "m": "Re1",
                          "w": 40,
                          "why": "White piles up on e4.",
                          "n": {
                           "m": "Bg4",
                           "why": "Pins the f3 knight, which defends d4.",
                           "r": []
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "Nc3",
                 "w": 40,
                 "why": "White offers a knight trade.",
                 "n": {
                  "m": "Nxc3",
                  "why": "Trade.",
                  "r": [
                   {
                    "m": "dxc3",
                    "w": 100,
                    "why": "White recaptures and opens lines.",
                    "n": {
                     "m": "Be7",
                     "why": "Develops.",
                     "r": [
                      {
                       "m": "Be3",
                       "w": 100,
                       "why": "White plans Qd2 and long castling.",
                       "n": {
                        "m": "Nc6",
                        "why": "Develops.",
                        "r": [
                         {
                          "m": "Qd2",
                          "w": 100,
                          "why": "White connects for long castling.",
                          "n": {
                           "m": "Be6",
                           "why": "Develops. ...Qd7 and castling come next.",
                           "r": []
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "Qe2",
                 "w": 10,
                 "why": "White sets a trap and threatens d3.",
                 "n": {
                  "m": "Qe7",
                  "why": "Defends the knight with a pin on the e-file.",
                  "r": [
                   {
                    "m": "d3",
                    "w": 100,
                    "why": "White kicks the knight.",
                    "n": {
                     "m": "Nf6",
                     "why": "The knight steps back. The queen trade comes next.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "Nc4",
              "w": 10,
              "why": "The knight retreats to c4.",
              "n": {
               "m": "Nxe4",
               "why": "Take back the pawn.",
               "r": []
              }
             },
             {
              "m": "Nxf7",
              "w": 5,
              "why": "The Cochrane Gambit.",
              "n": {
               "m": "Kxf7",
               "why": "Take the knight. Your king is safe enough.",
               "r": [
                {
                 "m": "Nc3",
                 "w": 100,
                 "why": "White develops.",
                 "n": {
                  "m": "c5",
                  "why": "Keeps White's d-pawn back.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "d4",
           "w": 15,
           "why": "White opens the center.",
           "n": {
            "m": "Nxe4",
            "why": "Take on e4.",
            "r": [
             {
              "m": "Bd3",
              "w": 70,
              "why": "White develops with a hit on your knight.",
              "n": {
               "m": "d5",
               "why": "Supports the knight.",
               "r": [
                {
                 "m": "Nxe5",
                 "w": 70,
                 "why": "White takes back the pawn.",
                 "n": {
                  "m": "Nd7",
                  "why": "Challenge the e5 knight.",
                  "r": [
                   {
                    "m": "Nxd7",
                    "w": 100,
                    "why": "White trades.",
                    "n": {
                     "m": "Bxd7",
                     "why": "Recapture.",
                     "r": [
                      {
                       "m": "O-O",
                       "w": 100,
                       "why": "White castles.",
                       "n": {
                        "m": "Bd6",
                        "why": "Develops toward the kingside.",
                        "r": []
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "dxe5",
                 "w": 30,
                 "why": "White takes with the pawn.",
                 "n": {
                  "m": "Nc5",
                  "why": "The knight steps back and hits the d3 bishop.",
                  "r": []
                 }
                }
               ]
              }
             },
             {
              "m": "dxe5",
              "w": 30,
              "why": "White takes back with the pawn.",
              "n": {
               "m": "d5",
               "why": "Supports the e4 knight.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "Nc3",
           "w": 10,
           "why": "White defends e4.",
           "n": {
            "m": "Nc6",
            "why": "The Four Knights.",
            "r": [
             {
              "m": "Bb5",
              "w": 50,
              "why": "The Spanish Four Knights.",
              "n": {
               "m": "Nd4",
               "why": "Hits the b5 bishop.",
               "r": [
                {
                 "m": "Nxd4",
                 "w": 50,
                 "why": "White trades.",
                 "n": {
                  "m": "exd4",
                  "why": "Recapture. Your pawn hits c3.",
                  "r": [
                   {
                    "m": "e5",
                    "w": 100,
                    "why": "White kicks your knight.",
                    "n": {
                     "m": "dxc3",
                     "why": "Take the knight.",
                     "r": [
                      {
                       "m": "exf6",
                       "w": 100,
                       "why": "White takes yours.",
                       "n": {
                        "m": "Qxf6",
                        "why": "Recapture.",
                        "r": []
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "Ba4",
                 "w": 50,
                 "why": "The bishop retreats.",
                 "n": {
                  "m": "Bc5",
                  "why": "Develops and eyes f2.",
                  "r": []
                 }
                }
               ]
              }
             },
             {
              "m": "d4",
              "w": 35,
              "why": "The Scotch Four Knights.",
              "n": {
               "m": "exd4",
               "why": "Take.",
               "r": [
                {
                 "m": "Nxd4",
                 "w": 100,
                 "why": "White recaptures.",
                 "n": {
                  "m": "Bb4",
                  "why": "Pins the c3 knight.",
                  "r": [
                   {
                    "m": "Nxc6",
                    "w": 100,
                    "why": "White trades.",
                    "n": {
                     "m": "bxc6",
                     "why": "Recapture toward the center.",
                     "r": [
                      {
                       "m": "Bd3",
                       "w": 100,
                       "why": "White develops.",
                       "n": {
                        "m": "d5",
                        "why": "Take the center.",
                        "r": []
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "Bc4",
              "w": 15,
              "why": "White develops.",
              "n": {
               "m": "Nxe4",
               "why": "Take with a fork trick: if Nxe4, ...d5 wins the piece back.",
               "r": [
                {
                 "m": "Nxe4",
                 "w": 100,
                 "why": "White takes.",
                 "n": {
                  "m": "d5",
                  "why": "Forks bishop and knight.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "Bc4",
           "w": 5,
           "why": "White ignores the attack on e4.",
           "n": {
            "m": "Nxe4",
            "why": "Take the pawn.",
            "r": [
             {
              "m": "Nc3",
              "w": 100,
              "why": "White develops.",
              "n": {
               "m": "Nxc3",
               "why": "Trade.",
               "r": [
                {
                 "m": "dxc3",
                 "w": 100,
                 "why": "White recaptures.",
                 "n": {
                  "m": "f6",
                  "why": "Guards e5. Your king is safe and you keep the extra pawn.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "Nc3",
        "w": 8,
        "why": "The Vienna.",
        "n": {
         "m": "Nf6",
         "why": "Develops and hits e4.",
         "r": [
          {
           "m": "f4",
           "w": 40,
           "why": "The Vienna Gambit.",
           "n": {
            "m": "d5",
            "why": "Strike in the center.",
            "r": [
             {
              "m": "fxe5",
              "w": 100,
              "why": "White takes.",
              "n": {
               "m": "Nxe4",
               "why": "Your knight takes the center.",
               "r": [
                {
                 "m": "Nf3",
                 "w": 100,
                 "why": "White develops.",
                 "n": {
                  "m": "Be7",
                  "why": "Develops and gets ready to castle.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "Bc4",
           "w": 40,
           "why": "White aims at f7.",
           "n": {
            "m": "Nc6",
            "why": "Develops.",
            "r": [
             {
              "m": "d3",
              "w": 100,
              "why": "White guards e4.",
              "n": {
               "m": "Bb4",
               "why": "Pins the c3 knight.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "Nf3",
           "w": 20,
           "why": "The Four Knights.",
           "n": {
            "m": "Nc6",
            "why": "Develops.",
            "r": [
             {
              "m": "Bb5",
              "w": 50,
              "why": "The Spanish Four Knights.",
              "n": {
               "m": "Nd4",
               "why": "Hits the b5 bishop.",
               "r": []
              }
             },
             {
              "m": "d4",
              "w": 50,
              "why": "White opens the center.",
              "n": {
               "m": "exd4",
               "why": "Take.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "Bc4",
        "w": 4,
        "why": "The Bishop's Opening.",
        "n": {
         "m": "Nf6",
         "why": "Develops and hits e4.",
         "r": [
          {
           "m": "d3",
           "w": 60,
           "why": "White guards e4.",
           "n": {
            "m": "c6",
            "why": "Prepares ...d5.",
            "r": [
             {
              "m": "Nf3",
              "w": 100,
              "why": "White develops.",
              "n": {
               "m": "d5",
               "why": "Takes the center.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "d4",
           "w": 40,
           "why": "White opens the center.",
           "n": {
            "m": "exd4",
            "why": "Take.",
            "r": [
             {
              "m": "Nf3",
              "w": 100,
              "why": "White develops.",
              "n": {
               "m": "Nxe4",
               "why": "Take the pawn.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "d4",
        "w": 4,
        "why": "The Center Game.",
        "n": {
         "m": "exd4",
         "why": "Take.",
         "r": [
          {
           "m": "Qxd4",
           "w": 50,
           "why": "White recaptures with the queen.",
           "n": {
            "m": "Nc6",
            "why": "Develops with tempo on the queen.",
            "r": [
             {
              "m": "Qe3",
              "w": 100,
              "why": "The queen steps back.",
              "n": {
               "m": "Nf6",
               "why": "Develops.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "c3",
           "w": 50,
           "why": "The Danish Gambit.",
           "n": {
            "m": "d5",
            "why": "Return the pawn and free your game.",
            "r": [
             {
              "m": "exd5",
              "w": 100,
              "why": "White takes.",
              "n": {
               "m": "Qxd5",
               "why": "Recapture.",
               "r": [
                {
                 "m": "cxd4",
                 "w": 100,
                 "why": "White recaptures.",
                 "n": {
                  "m": "Nc6",
                  "why": "Develops with pressure on d4.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "f4",
        "w": 4,
        "why": "The King's Gambit.",
        "n": {
         "m": "d5",
         "why": "The Falkbeer: counterattack in the center.",
         "r": [
          {
           "m": "exd5",
           "w": 100,
           "why": "White takes.",
           "n": {
            "m": "exf4",
            "why": "Take on f4.",
            "r": [
             {
              "m": "Nf3",
              "w": 100,
              "why": "White develops.",
              "n": {
               "m": "Nf6",
               "why": "Develops and hits d5.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       }
      ]
     }
    }
   ]
  }
 },
 {
  "id": "pirc",
  "name": "Pirc Defense",
  "side": "b",
  "group": "Black vs 1.e4",
  "intro": "Instead of 1...g6 you start with ...d6 and ...Nf6, so the knight hits e4 early. A good choice against players who like the Be3, Qd2 attack, because your ...c6 and ...b5 plan is ready for their long castling. Pairs well with the King's Indian against 1.d4.",
  "root": {
   "r": [
    {
     "m": "e4",
     "w": 100,
     "why": "White opens with the king's pawn.",
     "n": {
      "m": "d6",
      "why": "The Pirc move order. You play ...d6 and ...Nf6 first, so the knight hits e4 before White can build the biggest centers.",
      "r": [
       {
        "m": "d4",
        "w": 85,
        "why": "White takes the full center.",
        "n": {
         "m": "Nf6",
         "why": "Attacks e4 right away, so White must spend a move defending it.",
         "r": [
          {
           "m": "Nc3",
           "w": 80,
           "why": "The main move: it defends e4 and develops.",
           "n": {
            "m": "g6",
            "why": "Now the fianchetto. Your bishop on g7 will aim at White's center.",
            "r": [
             {
              "m": "Be3",
              "w": 30,
              "why": "White plans Qd2, f3 and long castling (the 150 Attack).",
              "n": {
               "m": "c6",
               "why": "Prepares ...b5 to attack on the queenside, where White's king is headed.",
               "r": [
                {
                 "m": "Qd2",
                 "w": 100,
                 "why": "White lines up queen and bishop, ready for Bh6 to trade off your g7 bishop.",
                 "n": {
                  "m": "b5",
                  "why": "Gains space and threatens ...b4 to push the knight away from e4.",
                  "r": [
                   {
                    "m": "f3",
                    "w": 70,
                    "why": "Supports e4 and prepares a kingside pawn storm.",
                    "n": {
                     "m": "Nbd7",
                     "why": "Develops and keeps ...e5 or ...c5 ready. Your queenside attack goes on with ...a5 and ...b4.",
                     "r": []
                    }
                   },
                   {
                    "m": "Bd3",
                    "w": 30,
                    "why": "Develops and covers e4.",
                    "n": {
                     "m": "Nbd7",
                     "why": "Develops and keeps ...e5 ready to hit the center.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "f4",
              "w": 25,
              "why": "The Austrian Attack: White builds a wall of pawns.",
              "n": {
               "m": "Bg7",
               "why": "The bishop goes to the long diagonal right away.",
               "r": [
                {
                 "m": "Nf3",
                 "w": 100,
                 "why": "Supports a later e5 push.",
                 "n": {
                  "m": "O-O",
                  "why": "Castle before the center opens.",
                  "r": [
                   {
                    "m": "Bd3",
                    "w": 60,
                    "why": "White protects e4 and aims at your king.",
                    "n": {
                     "m": "Na6",
                     "why": "Heads for b4 or c5 and supports ...c5. A main line against this setup.",
                     "r": []
                    }
                   },
                   {
                    "m": "Be2",
                    "w": 40,
                    "why": "A quieter setup.",
                    "n": {
                     "m": "c5",
                     "why": "Hits d4 straight away. If dxc5, ...Qa5 wins the pawn back.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "Nf3",
              "w": 30,
              "why": "The Classical: calm development.",
              "n": {
               "m": "Bg7",
               "why": "Takes the long diagonal.",
               "r": [
                {
                 "m": "Be2",
                 "w": 100,
                 "why": "White prepares to castle.",
                 "n": {
                  "m": "O-O",
                  "why": "Castle.",
                  "r": [
                   {
                    "m": "O-O",
                    "w": 100,
                    "why": "White castles.",
                    "n": {
                     "m": "Bg4",
                     "why": "Trades off the knight that guards d4 and e5, which eases your position.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "Bg5",
              "w": 15,
              "why": "White eyes your f6 knight and prepares Qd2.",
              "n": {
               "m": "Bg7",
               "why": "Takes the long diagonal.",
               "r": [
                {
                 "m": "Qd2",
                 "w": 100,
                 "why": "White prepares Bh6 or long castling.",
                 "n": {
                  "m": "h6",
                  "why": "Asks the bishop to decide now, before it can trade itself for yours on h6.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "Bd3",
           "w": 10,
           "why": "White defends e4 with the bishop.",
           "n": {
            "m": "e5",
            "why": "Strikes back in the center right away.",
            "r": []
           }
          },
          {
           "m": "Nd2",
           "w": 10,
           "why": "A quiet way to defend e4.",
           "n": {
            "m": "g6",
            "why": "Fianchetto as usual. The d2 knight blocks White's own bishop for now.",
            "r": []
           }
          }
         ]
        }
       },
       {
        "m": "Nc3",
        "w": 10,
        "why": "White develops first.",
        "n": {
         "m": "Nf6",
         "why": "Hits e4.",
         "r": [
          {
           "m": "d4",
           "w": 100,
           "why": "Back into the main lines.",
           "n": {
            "m": "g6",
            "why": "The same Pirc position as 2.d4 Nf6 3.Nc3 g6.",
            "r": []
           }
          }
         ]
        }
       },
       {
        "m": "f4",
        "w": 5,
        "why": "An early f4.",
        "n": {
         "m": "Nf6",
         "why": "Hits e4.",
         "r": [
          {
           "m": "Nc3",
           "w": 100,
           "why": "White defends e4.",
           "n": {
            "m": "g6",
            "why": "Fianchetto. Your bishop will aim at the long diagonal White has weakened.",
            "r": []
           }
          }
         ]
        }
       }
      ]
     }
    }
   ]
  }
 },
 {
  "id": "berlin",
  "name": "Ruy Lopez, Berlin Defense",
  "side": "b",
  "group": "Black vs 1.e4",
  "intro": "You meet 1.e4 e5 2.Nf3 with 2...Nc6, and against the Ruy Lopez you play the rock-solid Berlin (3...Nf6). The famous endgame after the early queen trade is very hard for White to crack. Also covers the Italian (with ...Bc5), the Scotch, the Four Knights and the Ponziani, plus White's other second moves.",
  "root": {
   "r": [
    {
     "m": "e4",
     "w": 100,
     "why": "White opens with the king's pawn.",
     "n": {
      "m": "e5",
      "why": "You take an equal share of the center.",
      "r": [
       {
        "m": "Nf3",
        "w": 80,
        "why": "White develops and attacks e5.",
        "n": {
         "m": "Nc6",
         "why": "Defends e5 while developing.",
         "r": [
          {
           "m": "Bb5",
           "w": 45,
           "why": "The Ruy Lopez: White pressures the knight that guards e5.",
           "n": {
            "m": "Nf6",
            "why": "The Berlin: you counterattack e4.",
            "r": [
             {
              "m": "O-O",
              "w": 75,
              "why": "White castles and lets you take e4.",
              "n": {
               "m": "Nxe4",
               "why": "Take the pawn. White will win it back, but the position gets simpler.",
               "r": [
                {
                 "m": "d4",
                 "w": 70,
                 "why": "White opens the center.",
                 "n": {
                  "m": "Nd6",
                  "why": "The knight hits the b5 bishop.",
                  "r": [
                   {
                    "m": "Bxc6",
                    "w": 100,
                    "why": "White trades.",
                    "n": {
                     "m": "dxc6",
                     "why": "Recapture toward the center. Your bishops get open lines.",
                     "r": [
                      {
                       "m": "dxe5",
                       "w": 100,
                       "why": "White hits your knight.",
                       "n": {
                        "m": "Nf5",
                        "why": "The knight retreats.",
                        "r": [
                         {
                          "m": "Qxd8+",
                          "w": 100,
                          "why": "White trades queens.",
                          "n": {
                           "m": "Kxd8",
                           "why": "Take back. Your king is safe without queens, and you have the bishop pair.",
                           "r": [
                            {
                             "m": "Nc3",
                             "w": 60,
                             "why": "White develops.",
                             "n": {
                              "m": "Ke8",
                              "why": "The king steps back toward safety. ...h6 and ...Be6 or ...Bd7 come next.",
                              "r": []
                             }
                            },
                            {
                             "m": "h3",
                             "w": 40,
                             "why": "White keeps your pieces off g4.",
                             "n": {
                              "m": "Ke8",
                              "why": "The king steps back toward safety.",
                              "r": []
                             }
                            }
                           ]
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "Re1",
                 "w": 30,
                 "why": "White attacks your knight at once.",
                 "n": {
                  "m": "Nd6",
                  "why": "The knight retreats.",
                  "r": [
                   {
                    "m": "Nxe5",
                    "w": 100,
                    "why": "White wins back the pawn.",
                    "n": {
                     "m": "Be7",
                     "why": "Develops and gets ready to castle.",
                     "r": [
                      {
                       "m": "Bf1",
                       "w": 100,
                       "why": "The bishop steps back.",
                       "n": {
                        "m": "Nxe5",
                        "why": "Trade knights.",
                        "r": [
                         {
                          "m": "Rxe5",
                          "w": 100,
                          "why": "White recaptures with the rook.",
                          "n": {
                           "m": "O-O",
                           "why": "Castle.",
                           "r": [
                            {
                             "m": "d4",
                             "w": 100,
                             "why": "White takes the center.",
                             "n": {
                              "m": "Bf6",
                              "why": "Hits the rook.",
                              "r": [
                               {
                                "m": "Re1",
                                "w": 100,
                                "why": "The rook retreats.",
                                "n": {
                                 "m": "Re8",
                                 "why": "Trade off the active rook.",
                                 "r": []
                                }
                               }
                              ]
                             }
                            }
                           ]
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "d3",
              "w": 20,
              "why": "White guards e4: the Anti-Berlin.",
              "n": {
               "m": "Bc5",
               "why": "Develops and eyes f2.",
               "r": [
                {
                 "m": "c3",
                 "w": 60,
                 "why": "White prepares d4.",
                 "n": {
                  "m": "O-O",
                  "why": "Castle.",
                  "r": [
                   {
                    "m": "O-O",
                    "w": 100,
                    "why": "White castles.",
                    "n": {
                     "m": "d6",
                     "why": "Supports e5 and opens the c8 bishop.",
                     "r": []
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "O-O",
                 "w": 40,
                 "why": "White castles.",
                 "n": {
                  "m": "d6",
                  "why": "Supports e5 and opens the c8 bishop.",
                  "r": []
                 }
                }
               ]
              }
             },
             {
              "m": "Nc3",
              "w": 5,
              "why": "White develops.",
              "n": {
               "m": "Nd4",
               "why": "Hits the b5 bishop.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "Bc4",
           "w": 30,
           "why": "The Italian Game.",
           "n": {
            "m": "Bc5",
            "why": "The Giuoco Piano: your bishop aims at f2.",
            "r": [
             {
              "m": "c3",
              "w": 60,
              "why": "White prepares d4.",
              "n": {
               "m": "Nf6",
               "why": "Develops and hits e4.",
               "r": [
                {
                 "m": "d3",
                 "w": 100,
                 "why": "White guards e4.",
                 "n": {
                  "m": "d6",
                  "why": "Supports e5.",
                  "r": [
                   {
                    "m": "O-O",
                    "w": 100,
                    "why": "White castles.",
                    "n": {
                     "m": "O-O",
                     "why": "Castle.",
                     "r": [
                      {
                       "m": "Re1",
                       "w": 60,
                       "why": "White backs e4.",
                       "n": {
                        "m": "a6",
                        "why": "Makes room for ...Ba7.",
                        "r": []
                       }
                      },
                      {
                       "m": "Bb3",
                       "w": 40,
                       "why": "The bishop steps back.",
                       "n": {
                        "m": "a6",
                        "why": "Makes room for ...Ba7.",
                        "r": []
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "O-O",
              "w": 20,
              "why": "White castles.",
              "n": {
               "m": "Nf6",
               "why": "Develops and hits e4.",
               "r": [
                {
                 "m": "d3",
                 "w": 100,
                 "why": "White guards e4.",
                 "n": {
                  "m": "d6",
                  "why": "Supports e5.",
                  "r": []
                 }
                }
               ]
              }
             },
             {
              "m": "b4",
              "w": 10,
              "why": "The Evans Gambit.",
              "n": {
               "m": "Bxb4",
               "why": "Take the pawn.",
               "r": [
                {
                 "m": "c3",
                 "w": 100,
                 "why": "White kicks the bishop.",
                 "n": {
                  "m": "Ba5",
                  "why": "The bishop keeps an eye on c3.",
                  "r": [
                   {
                    "m": "d4",
                    "w": 100,
                    "why": "White opens the center.",
                    "n": {
                     "m": "d6",
                     "why": "The Lasker Defense: hold e5 and keep a solid center.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "Nc3",
              "w": 10,
              "why": "White develops.",
              "n": {
               "m": "Nf6",
               "why": "Develops.",
               "r": [
                {
                 "m": "d3",
                 "w": 100,
                 "why": "White guards e4.",
                 "n": {
                  "m": "d6",
                  "why": "Supports e5.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "d4",
           "w": 15,
           "why": "The Scotch.",
           "n": {
            "m": "exd4",
            "why": "Take.",
            "r": [
             {
              "m": "Nxd4",
              "w": 80,
              "why": "White recaptures.",
              "n": {
               "m": "Nf6",
               "why": "Develops and hits e4.",
               "r": [
                {
                 "m": "Nxc6",
                 "w": 70,
                 "why": "White trades.",
                 "n": {
                  "m": "bxc6",
                  "why": "Recapture toward the center.",
                  "r": [
                   {
                    "m": "e5",
                    "w": 100,
                    "why": "White kicks your knight.",
                    "n": {
                     "m": "Qe7",
                     "why": "Pins the e5 pawn.",
                     "r": [
                      {
                       "m": "Qe2",
                       "w": 100,
                       "why": "White breaks the pin.",
                       "n": {
                        "m": "Nd5",
                        "why": "The knight finds a central square.",
                        "r": [
                         {
                          "m": "c4",
                          "w": 100,
                          "why": "White kicks the knight.",
                          "n": {
                           "m": "Ba6",
                           "why": "Pins the c4 pawn.",
                           "r": []
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "Nc3",
                 "w": 30,
                 "why": "White guards e4.",
                 "n": {
                  "m": "Bb4",
                  "why": "Pins the knight.",
                  "r": [
                   {
                    "m": "Nxc6",
                    "w": 100,
                    "why": "White trades.",
                    "n": {
                     "m": "bxc6",
                     "why": "Recapture.",
                     "r": [
                      {
                       "m": "Bd3",
                       "w": 100,
                       "why": "White develops.",
                       "n": {
                        "m": "d5",
                        "why": "Take the center.",
                        "r": []
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "c3",
              "w": 10,
              "why": "The Göring Gambit.",
              "n": {
               "m": "d5",
               "why": "Return the pawn and free your game.",
               "r": [
                {
                 "m": "exd5",
                 "w": 100,
                 "why": "White takes.",
                 "n": {
                  "m": "Qxd5",
                  "why": "Recapture.",
                  "r": [
                   {
                    "m": "cxd4",
                    "w": 100,
                    "why": "White recaptures.",
                    "n": {
                     "m": "Bg4",
                     "why": "Pins the f3 knight, which guards d4.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "Bc4",
              "w": 10,
              "why": "White develops.",
              "n": {
               "m": "Nf6",
               "why": "Develops and hits e4.",
               "r": [
                {
                 "m": "e5",
                 "w": 100,
                 "why": "White kicks the knight.",
                 "n": {
                  "m": "d5",
                  "why": "Counterattack the bishop.",
                  "r": [
                   {
                    "m": "Bb5",
                    "w": 100,
                    "why": "The bishop steps aside.",
                    "n": {
                     "m": "Ne4",
                     "why": "The knight finds a strong square.",
                     "r": [
                      {
                       "m": "Nxd4",
                       "w": 100,
                       "why": "White wins back the pawn.",
                       "n": {
                        "m": "Bd7",
                        "why": "Develops and breaks the pin.",
                        "r": []
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "Nc3",
           "w": 7,
           "why": "The Four Knights.",
           "n": {
            "m": "Nf6",
            "why": "Develops.",
            "r": [
             {
              "m": "Bb5",
              "w": 50,
              "why": "The Spanish Four Knights.",
              "n": {
               "m": "Nd4",
               "why": "Hits the b5 bishop.",
               "r": [
                {
                 "m": "Nxd4",
                 "w": 50,
                 "why": "White trades.",
                 "n": {
                  "m": "exd4",
                  "why": "Recapture. Your pawn hits c3.",
                  "r": [
                   {
                    "m": "e5",
                    "w": 100,
                    "why": "White kicks your knight.",
                    "n": {
                     "m": "dxc3",
                     "why": "Take the knight.",
                     "r": [
                      {
                       "m": "exf6",
                       "w": 100,
                       "why": "White takes yours.",
                       "n": {
                        "m": "Qxf6",
                        "why": "Recapture.",
                        "r": []
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "Ba4",
                 "w": 50,
                 "why": "The bishop retreats.",
                 "n": {
                  "m": "Bc5",
                  "why": "Develops and eyes f2.",
                  "r": []
                 }
                }
               ]
              }
             },
             {
              "m": "d4",
              "w": 35,
              "why": "The Scotch Four Knights.",
              "n": {
               "m": "exd4",
               "why": "Take.",
               "r": [
                {
                 "m": "Nxd4",
                 "w": 100,
                 "why": "White recaptures.",
                 "n": {
                  "m": "Bb4",
                  "why": "Pins the c3 knight.",
                  "r": [
                   {
                    "m": "Nxc6",
                    "w": 100,
                    "why": "White trades.",
                    "n": {
                     "m": "bxc6",
                     "why": "Recapture toward the center.",
                     "r": [
                      {
                       "m": "Bd3",
                       "w": 100,
                       "why": "White develops.",
                       "n": {
                        "m": "d5",
                        "why": "Take the center.",
                        "r": []
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "Bc4",
              "w": 15,
              "why": "White develops.",
              "n": {
               "m": "Nxe4",
               "why": "Take with a fork trick: if Nxe4, ...d5 wins the piece back.",
               "r": [
                {
                 "m": "Nxe4",
                 "w": 100,
                 "why": "White takes.",
                 "n": {
                  "m": "d5",
                  "why": "Forks bishop and knight.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "c3",
           "w": 3,
           "why": "The Ponziani.",
           "n": {
            "m": "Nf6",
            "why": "Hits e4.",
            "r": [
             {
              "m": "d4",
              "w": 100,
              "why": "White builds the center.",
              "n": {
               "m": "Nxe4",
               "why": "Take the pawn.",
               "r": [
                {
                 "m": "d5",
                 "w": 100,
                 "why": "White kicks the c6 knight.",
                 "n": {
                  "m": "Ne7",
                  "why": "The knight retreats.",
                  "r": [
                   {
                    "m": "Nxe5",
                    "w": 100,
                    "why": "White wins back the pawn.",
                    "n": {
                     "m": "Ng6",
                     "why": "Challenge the e5 knight.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "Nc3",
        "w": 8,
        "why": "The Vienna.",
        "n": {
         "m": "Nf6",
         "why": "Develops and hits e4.",
         "r": [
          {
           "m": "f4",
           "w": 40,
           "why": "The Vienna Gambit.",
           "n": {
            "m": "d5",
            "why": "Strike in the center.",
            "r": [
             {
              "m": "fxe5",
              "w": 100,
              "why": "White takes.",
              "n": {
               "m": "Nxe4",
               "why": "Your knight takes the center.",
               "r": [
                {
                 "m": "Nf3",
                 "w": 100,
                 "why": "White develops.",
                 "n": {
                  "m": "Be7",
                  "why": "Develops and gets ready to castle.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "Bc4",
           "w": 40,
           "why": "White aims at f7.",
           "n": {
            "m": "Nc6",
            "why": "Develops.",
            "r": [
             {
              "m": "d3",
              "w": 100,
              "why": "White guards e4.",
              "n": {
               "m": "Bb4",
               "why": "Pins the c3 knight.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "Nf3",
           "w": 20,
           "why": "The Four Knights.",
           "n": {
            "m": "Nc6",
            "why": "Develops.",
            "r": [
             {
              "m": "Bb5",
              "w": 50,
              "why": "The Spanish Four Knights.",
              "n": {
               "m": "Nd4",
               "why": "Hits the b5 bishop.",
               "r": []
              }
             },
             {
              "m": "d4",
              "w": 50,
              "why": "White opens the center.",
              "n": {
               "m": "exd4",
               "why": "Take.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "Bc4",
        "w": 4,
        "why": "The Bishop's Opening.",
        "n": {
         "m": "Nf6",
         "why": "Develops and hits e4.",
         "r": [
          {
           "m": "d3",
           "w": 60,
           "why": "White guards e4.",
           "n": {
            "m": "c6",
            "why": "Prepares ...d5.",
            "r": [
             {
              "m": "Nf3",
              "w": 100,
              "why": "White develops.",
              "n": {
               "m": "d5",
               "why": "Takes the center.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "d4",
           "w": 40,
           "why": "White opens the center.",
           "n": {
            "m": "exd4",
            "why": "Take.",
            "r": [
             {
              "m": "Nf3",
              "w": 100,
              "why": "White develops.",
              "n": {
               "m": "Nxe4",
               "why": "Take the pawn.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "d4",
        "w": 4,
        "why": "The Center Game.",
        "n": {
         "m": "exd4",
         "why": "Take.",
         "r": [
          {
           "m": "Qxd4",
           "w": 50,
           "why": "White recaptures with the queen.",
           "n": {
            "m": "Nc6",
            "why": "Develops with tempo on the queen.",
            "r": [
             {
              "m": "Qe3",
              "w": 100,
              "why": "The queen steps back.",
              "n": {
               "m": "Nf6",
               "why": "Develops.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "c3",
           "w": 50,
           "why": "The Danish Gambit.",
           "n": {
            "m": "d5",
            "why": "Return the pawn and free your game.",
            "r": [
             {
              "m": "exd5",
              "w": 100,
              "why": "White takes.",
              "n": {
               "m": "Qxd5",
               "why": "Recapture.",
               "r": [
                {
                 "m": "cxd4",
                 "w": 100,
                 "why": "White recaptures.",
                 "n": {
                  "m": "Nc6",
                  "why": "Develops with pressure on d4.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "f4",
        "w": 4,
        "why": "The King's Gambit.",
        "n": {
         "m": "d5",
         "why": "The Falkbeer: counterattack in the center.",
         "r": [
          {
           "m": "exd5",
           "w": 100,
           "why": "White takes.",
           "n": {
            "m": "exf4",
            "why": "Take on f4.",
            "r": [
             {
              "m": "Nf3",
              "w": 100,
              "why": "White develops.",
              "n": {
               "m": "Nf6",
               "why": "Develops and hits d5.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       }
      ]
     }
    }
   ]
  }
 },
 {
  "id": "scandi",
  "name": "Scandinavian Defense",
  "side": "b",
  "group": "Black vs 1.e4",
  "intro": "You hit e4 at once with ...d5. After the trade your queen comes out early, but on a5 it is safe and active. A low-theory choice with a clear setup: ...Qa5, ...Nf6, ...c6, ...Bf5 and ...e6.",
  "root": {
   "r": [
    {
     "m": "e4",
     "w": 100,
     "why": "White opens with the king's pawn.",
     "n": {
      "m": "d5",
      "why": "The Scandinavian: you challenge e4 right away.",
      "r": [
       {
        "m": "exd5",
        "w": 90,
        "why": "White takes.",
        "n": {
         "m": "Qxd5",
         "why": "Recapture with the queen.",
         "r": [
          {
           "m": "Nc3",
           "w": 85,
           "why": "White develops with gain of time against your queen.",
           "n": {
            "m": "Qa5",
            "why": "The queen goes to a5, where it is safe and pins the knight.",
            "r": [
             {
              "m": "d4",
              "w": 80,
              "why": "White takes the center.",
              "n": {
               "m": "Nf6",
               "why": "Develops.",
               "r": [
                {
                 "m": "Nf3",
                 "w": 100,
                 "why": "White develops.",
                 "n": {
                  "m": "c6",
                  "why": "Gives your queen a retreat and keeps White's pieces off b5 and d5.",
                  "r": [
                   {
                    "m": "Bc4",
                    "w": 60,
                    "why": "White develops actively.",
                    "n": {
                     "m": "Bf5",
                     "why": "Develops outside the pawn chain before ...e6.",
                     "r": [
                      {
                       "m": "Bd2",
                       "w": 100,
                       "why": "White unpins the knight.",
                       "n": {
                        "m": "e6",
                        "why": "Opens the f8 bishop. Your setup is complete.",
                        "r": []
                       }
                      }
                     ]
                    }
                   },
                   {
                    "m": "Bd2",
                    "w": 40,
                    "why": "White unpins the knight first.",
                    "n": {
                     "m": "Bf5",
                     "why": "Develops outside the pawn chain before ...e6.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "Nf3",
              "w": 20,
              "why": "White develops first.",
              "n": {
               "m": "Nf6",
               "why": "Develops.",
               "r": [
                {
                 "m": "d4",
                 "w": 100,
                 "why": "Back to the main line.",
                 "n": {
                  "m": "c6",
                  "why": "Gives your queen a retreat and keeps White's pieces off b5 and d5.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "Nf3",
           "w": 10,
           "why": "White develops without hitting your queen.",
           "n": {
            "m": "Bg4",
            "why": "Pins the knight.",
            "r": [
             {
              "m": "Be2",
              "w": 100,
              "why": "White unpins.",
              "n": {
               "m": "Nc6",
               "why": "Develops. ...O-O-O can follow.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "d4",
           "w": 5,
           "why": "White takes the center.",
           "n": {
            "m": "e5",
            "why": "Strikes at d4 right away. If White takes on e5, ...Qxd1+ trades queens and White's king loses the right to castle.",
            "r": []
           }
          }
         ]
        }
       },
       {
        "m": "e5",
        "w": 5,
        "why": "White pushes past.",
        "n": {
         "m": "Bf5",
         "why": "Develops outside the pawn chain. ...e6 and ...c5 follow.",
         "r": []
        }
       },
       {
        "m": "Nc3",
        "w": 5,
        "why": "White defends e4.",
        "n": {
         "m": "d4",
         "why": "Gains space and kicks the knight.",
         "r": []
        }
       }
      ]
     }
    }
   ]
  }
 },
 {
  "id": "dragon",
  "name": "Sicilian Dragon",
  "side": "b",
  "group": "Black vs 1.e4",
  "intro": "You fianchetto the dark-squared bishop on g7, where it rakes the long diagonal toward White's queenside. Games are sharp: White often castles long and attacks your king while you counterattack down the c-file. Also covers the Bb5+ line, the Closed Sicilian and the Alapin (2.c3), the same way as the Najdorf.",
  "root": {
   "r": [
    {
     "m": "e4",
     "w": 100,
     "why": "White opens with the king's pawn.",
     "n": {
      "m": "c5",
      "why": "The Sicilian: you fight for d4 from the side and unbalance the game.",
      "r": [
       {
        "m": "Nf3",
        "w": 75,
        "why": "White develops and prepares d4.",
        "n": {
         "m": "d6",
         "why": "Covers e5 and opens the c8 bishop.",
         "r": [
          {
           "m": "d4",
           "w": 90,
           "why": "The Open Sicilian: White opens the center.",
           "n": {
            "m": "cxd4",
            "why": "Take. You trade a wing pawn for a central one.",
            "r": [
             {
              "m": "Nxd4",
              "w": 100,
              "why": "White recaptures.",
              "n": {
               "m": "Nf6",
               "why": "Develops with an attack on e4.",
               "r": [
                {
                 "m": "Nc3",
                 "w": 100,
                 "why": "White defends e4.",
                 "n": {
                  "m": "g6",
                  "why": "The Dragon: your bishop goes to g7.",
                  "r": [
                   {
                    "m": "Be3",
                    "w": 55,
                    "why": "White heads for the Yugoslav Attack.",
                    "n": {
                     "m": "Bg7",
                     "why": "The Dragon bishop takes the long diagonal.",
                     "r": [
                      {
                       "m": "f3",
                       "w": 80,
                       "why": "White guards e4 and stops ...Ng4.",
                       "n": {
                        "m": "O-O",
                        "why": "Castle before the storm.",
                        "r": [
                         {
                          "m": "Qd2",
                          "w": 100,
                          "why": "White prepares Bh6 and long castling.",
                          "n": {
                           "m": "Nc6",
                           "why": "Develops and hits d4.",
                           "r": [
                            {
                             "m": "Bc4",
                             "w": 50,
                             "why": "The bishop aims at f7 and stops ...d5.",
                             "n": {
                              "m": "Bd7",
                              "why": "Develops and connects your rooks.",
                              "r": [
                               {
                                "m": "O-O-O",
                                "w": 60,
                                "why": "White castles long.",
                                "n": {
                                 "m": "Rc8",
                                 "why": "Your rook takes the half-open c-file.",
                                 "r": [
                                  {
                                   "m": "Bb3",
                                   "w": 100,
                                   "why": "The bishop steps out of ...Rxc4 ideas.",
                                   "n": {
                                    "m": "Ne5",
                                    "why": "The knight heads for c4.",
                                    "r": []
                                   }
                                  }
                                 ]
                                }
                               },
                               {
                                "m": "h4",
                                "w": 40,
                                "why": "White starts the attack at once.",
                                "n": {
                                 "m": "h5",
                                 "why": "Stops h5 and keeps your king safe.",
                                 "r": []
                                }
                               }
                              ]
                             }
                            },
                            {
                             "m": "O-O-O",
                             "w": 50,
                             "why": "White castles long.",
                             "n": {
                              "m": "d5",
                              "why": "Strike in the center at once. This frees your game.",
                              "r": []
                             }
                            }
                           ]
                          }
                         }
                        ]
                       }
                      },
                      {
                       "m": "Be2",
                       "w": 20,
                       "why": "A quieter setup.",
                       "n": {
                        "m": "O-O",
                        "why": "Castle.",
                        "r": []
                       }
                      }
                     ]
                    }
                   },
                   {
                    "m": "Be2",
                    "w": 25,
                    "why": "The Classical Dragon.",
                    "n": {
                     "m": "Bg7",
                     "why": "Develops.",
                     "r": [
                      {
                       "m": "O-O",
                       "w": 60,
                       "why": "White castles.",
                       "n": {
                        "m": "O-O",
                        "why": "Castle.",
                        "r": [
                         {
                          "m": "Be3",
                          "w": 100,
                          "why": "White develops.",
                          "n": {
                           "m": "Nc6",
                           "why": "Develops and hits d4.",
                           "r": [
                            {
                             "m": "Nb3",
                             "w": 100,
                             "why": "White's knight steps back.",
                             "n": {
                              "m": "Be6",
                              "why": "Develops and eyes c4 and b3.",
                              "r": []
                             }
                            }
                           ]
                          }
                         }
                        ]
                       }
                      },
                      {
                       "m": "Be3",
                       "w": 40,
                       "why": "White develops.",
                       "n": {
                        "m": "Nc6",
                        "why": "Develops and hits d4.",
                        "r": [
                         {
                          "m": "O-O",
                          "w": 100,
                          "why": "White castles.",
                          "n": {
                           "m": "O-O",
                           "why": "Castle.",
                           "r": []
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   },
                   {
                    "m": "f3",
                    "w": 10,
                    "why": "White guards e4 first.",
                    "n": {
                     "m": "Bg7",
                     "why": "Develops.",
                     "r": [
                      {
                       "m": "Be3",
                       "w": 100,
                       "why": "White develops.",
                       "n": {
                        "m": "O-O",
                        "why": "Castle. Qd2 brings back the Yugoslav.",
                        "r": []
                       }
                      }
                     ]
                    }
                   },
                   {
                    "m": "g3",
                    "w": 10,
                    "why": "White fianchettoes.",
                    "n": {
                     "m": "Bg7",
                     "why": "Develops.",
                     "r": [
                      {
                       "m": "Bg2",
                       "w": 100,
                       "why": "White's bishop faces yours.",
                       "n": {
                        "m": "O-O",
                        "why": "Castle.",
                        "r": []
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "Bb5+",
           "w": 10,
           "why": "The Moscow Variation: White avoids the main lines.",
           "n": {
            "m": "Bd7",
            "why": "Block the check and offer to trade.",
            "r": [
             {
              "m": "Bxd7+",
              "w": 100,
              "why": "White trades.",
              "n": {
               "m": "Qxd7",
               "why": "Recapture. ...Nc6 and ...Nf6 develop next, with a comfortable game.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "c3",
        "w": 15,
        "why": "The Alapin: White wants to play d4 and recapture with a pawn.",
        "n": {
         "m": "Nf6",
         "why": "Hits e4 at once, before White gets d4 in.",
         "r": [
          {
           "m": "e5",
           "w": 100,
           "why": "White kicks the knight.",
           "n": {
            "m": "Nd5",
            "why": "The knight finds a central square.",
            "r": [
             {
              "m": "d4",
              "w": 100,
              "why": "White builds the center.",
              "n": {
               "m": "cxd4",
               "why": "Take, so White gets no pawn on d4 for free.",
               "r": [
                {
                 "m": "cxd4",
                 "w": 100,
                 "why": "White recaptures.",
                 "n": {
                  "m": "d6",
                  "why": "Hits e5. You develop fast against White's center.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "Nc3",
        "w": 10,
        "why": "The Closed Sicilian: White skips d4.",
        "n": {
         "m": "Nc6",
         "why": "Develops and covers d4.",
         "r": [
          {
           "m": "g3",
           "w": 100,
           "why": "White fianchettoes.",
           "n": {
            "m": "g6",
            "why": "You fianchetto too.",
            "r": [
             {
              "m": "Bg2",
              "w": 100,
              "why": "White's bishop takes the long diagonal.",
              "n": {
               "m": "Bg7",
               "why": "Your bishop takes the long diagonal. ...d6 and ...e6 or ...e5 come next.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       }
      ]
     }
    }
   ]
  }
 },
 {
  "id": "najdorf",
  "name": "Sicilian Najdorf",
  "side": "b",
  "group": "Black vs 1.e4",
  "intro": "The most popular fighting answer to 1.e4. You trade your c-pawn for White's d-pawn, which gives you an extra central pawn, then ...a6 keeps White's pieces off b5 and prepares ...e5 or ...e6. Also covers the Bb5+ line, the Closed Sicilian and the Alapin (2.c3).",
  "root": {
   "r": [
    {
     "m": "e4",
     "w": 100,
     "why": "White opens with the king's pawn.",
     "n": {
      "m": "c5",
      "why": "The Sicilian: you fight for d4 from the side and unbalance the game.",
      "r": [
       {
        "m": "Nf3",
        "w": 75,
        "why": "White develops and prepares d4.",
        "n": {
         "m": "d6",
         "why": "Covers e5 and opens the c8 bishop.",
         "r": [
          {
           "m": "d4",
           "w": 90,
           "why": "The Open Sicilian: White opens the center.",
           "n": {
            "m": "cxd4",
            "why": "Take. You trade a wing pawn for a central one.",
            "r": [
             {
              "m": "Nxd4",
              "w": 100,
              "why": "White recaptures.",
              "n": {
               "m": "Nf6",
               "why": "Develops with an attack on e4.",
               "r": [
                {
                 "m": "Nc3",
                 "w": 100,
                 "why": "White defends e4.",
                 "n": {
                  "m": "a6",
                  "why": "The Najdorf. ...a6 keeps White's pieces off b5 and prepares ...e5 or ...b5.",
                  "r": [
                   {
                    "m": "Be3",
                    "w": 40,
                    "why": "The English Attack: White plans f3, Qd2 and long castling.",
                    "n": {
                     "m": "e5",
                     "why": "Kicks the d4 knight and takes your share of the center.",
                     "r": [
                      {
                       "m": "Nb3",
                       "w": 100,
                       "why": "The knight retreats.",
                       "n": {
                        "m": "Be6",
                        "why": "Develops and covers d5, the key square.",
                        "r": [
                         {
                          "m": "f3",
                          "w": 100,
                          "why": "White supports e4 and prepares g4.",
                          "n": {
                           "m": "Be7",
                           "why": "Develop, then castle.",
                           "r": []
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   },
                   {
                    "m": "Be2",
                    "w": 25,
                    "why": "A quieter, positional setup.",
                    "n": {
                     "m": "e5",
                     "why": "Kicks the knight and takes central space.",
                     "r": [
                      {
                       "m": "Nb3",
                       "w": 100,
                       "why": "The knight retreats.",
                       "n": {
                        "m": "Be7",
                        "why": "Develops and gets ready to castle.",
                        "r": [
                         {
                          "m": "O-O",
                          "w": 100,
                          "why": "White castles.",
                          "n": {
                           "m": "O-O",
                           "why": "Castle. ...Be6 and ...Nbd7 come next.",
                           "r": []
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   },
                   {
                    "m": "Bg5",
                    "w": 20,
                    "why": "White pins the f6 knight and plans f4.",
                    "n": {
                     "m": "e6",
                     "why": "Solid: breaks the pin with ...Be7 next and covers d5.",
                     "r": [
                      {
                       "m": "f4",
                       "w": 100,
                       "why": "White prepares e5 or f5.",
                       "n": {
                        "m": "Be7",
                        "why": "Breaks the pin. ...Qc7 and ...Nbd7 come next.",
                        "r": []
                       }
                      }
                     ]
                    }
                   },
                   {
                    "m": "Bc4",
                    "w": 15,
                    "why": "The Sozin: the bishop aims at f7 and e6.",
                    "n": {
                     "m": "e6",
                     "why": "Blunts the bishop.",
                     "r": [
                      {
                       "m": "Bb3",
                       "w": 100,
                       "why": "The bishop steps back out of ...d5 and ...b5 ideas.",
                       "n": {
                        "m": "b5",
                        "why": "Takes queenside space. ...Bb7 next hits e4.",
                        "r": []
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "Bb5+",
           "w": 10,
           "why": "The Moscow Variation: White avoids the main lines.",
           "n": {
            "m": "Bd7",
            "why": "Block the check and offer to trade.",
            "r": [
             {
              "m": "Bxd7+",
              "w": 100,
              "why": "White trades.",
              "n": {
               "m": "Qxd7",
               "why": "Recapture. ...Nc6 and ...Nf6 develop next, with a comfortable game.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "c3",
        "w": 15,
        "why": "The Alapin: White wants to play d4 and recapture with a pawn.",
        "n": {
         "m": "Nf6",
         "why": "Hits e4 at once, before White gets d4 in.",
         "r": [
          {
           "m": "e5",
           "w": 100,
           "why": "White kicks the knight.",
           "n": {
            "m": "Nd5",
            "why": "The knight finds a central square.",
            "r": [
             {
              "m": "d4",
              "w": 100,
              "why": "White builds the center.",
              "n": {
               "m": "cxd4",
               "why": "Take, so White gets no pawn on d4 for free.",
               "r": [
                {
                 "m": "cxd4",
                 "w": 100,
                 "why": "White recaptures.",
                 "n": {
                  "m": "d6",
                  "why": "Hits e5. You develop fast against White's center.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "Nc3",
        "w": 10,
        "why": "The Closed Sicilian: White skips d4.",
        "n": {
         "m": "Nc6",
         "why": "Develops and covers d4.",
         "r": [
          {
           "m": "g3",
           "w": 100,
           "why": "White fianchettoes.",
           "n": {
            "m": "g6",
            "why": "You fianchetto too.",
            "r": [
             {
              "m": "Bg2",
              "w": 100,
              "why": "White's bishop takes the long diagonal.",
              "n": {
               "m": "Bg7",
               "why": "Your bishop takes the long diagonal. ...d6 and ...e6 or ...e5 come next.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       }
      ]
     }
    }
   ]
  }
 },
 {
  "id": "sveshnikov",
  "name": "Sicilian Sveshnikov",
  "side": "b",
  "group": "Black vs 1.e4",
  "intro": "You play an early ...e5, kicking White's knight and grabbing central space. It leaves a hole on d5 and a backward d-pawn, but your pieces get very active. A favorite at top level. Also covers the Rossolimo (3.Bb5), the Closed Sicilian and the Alapin (2.c3).",
  "root": {
   "r": [
    {
     "m": "e4",
     "w": 100,
     "why": "White opens with the king's pawn.",
     "n": {
      "m": "c5",
      "why": "The Sicilian: you fight for d4 from the side and unbalance the game.",
      "r": [
       {
        "m": "Nf3",
        "w": 75,
        "why": "White develops and prepares d4.",
        "n": {
         "m": "Nc6",
         "why": "Develops and covers d4.",
         "r": [
          {
           "m": "d4",
           "w": 80,
           "why": "The Open Sicilian.",
           "n": {
            "m": "cxd4",
            "why": "Take. You trade a wing pawn for a central one.",
            "r": [
             {
              "m": "Nxd4",
              "w": 100,
              "why": "White recaptures.",
              "n": {
               "m": "Nf6",
               "why": "Develops with an attack on e4.",
               "r": [
                {
                 "m": "Nc3",
                 "w": 95,
                 "why": "White defends e4.",
                 "n": {
                  "m": "e5",
                  "why": "The Sveshnikov: you kick the knight and take central space.",
                  "r": [
                   {
                    "m": "Ndb5",
                    "w": 75,
                    "why": "The main line: the knight eyes d6.",
                    "n": {
                     "m": "d6",
                     "why": "Covers d6.",
                     "r": [
                      {
                       "m": "Bg5",
                       "w": 80,
                       "why": "White pins the knight that guards d5.",
                       "n": {
                        "m": "a6",
                        "why": "Kicks the b5 knight.",
                        "r": [
                         {
                          "m": "Na3",
                          "w": 100,
                          "why": "The knight retreats to the rim.",
                          "n": {
                           "m": "b5",
                           "why": "Keeps the a3 knight out of c4.",
                           "r": [
                            {
                             "m": "Bxf6",
                             "w": 50,
                             "why": "White gives up the bishop to win control of d5.",
                             "n": {
                              "m": "gxf6",
                              "why": "Recapture. You get the bishop pair and the f-pawn can push to f5.",
                              "r": [
                               {
                                "m": "Nd5",
                                "w": 100,
                                "why": "White takes d5.",
                                "n": {
                                 "m": "f5",
                                 "why": "Hits e4 and opens your g-file.",
                                 "r": []
                                }
                               }
                              ]
                             }
                            },
                            {
                             "m": "Nd5",
                             "w": 50,
                             "why": "White takes d5 first.",
                             "n": {
                              "m": "Be7",
                              "why": "Develops and breaks the pin.",
                              "r": [
                               {
                                "m": "Bxf6",
                                "w": 100,
                                "why": "White trades on f6.",
                                "n": {
                                 "m": "Bxf6",
                                 "why": "Recapture with the bishop.",
                                 "r": [
                                  {
                                   "m": "c3",
                                   "w": 100,
                                   "why": "White prepares Nc2 to bring the a3 knight back.",
                                   "n": {
                                    "m": "O-O",
                                    "why": "Castle.",
                                    "r": []
                                   }
                                  }
                                 ]
                                }
                               }
                              ]
                             }
                            }
                           ]
                          }
                         }
                        ]
                       }
                      },
                      {
                       "m": "Nd5",
                       "w": 20,
                       "why": "White takes d5 at once.",
                       "n": {
                        "m": "Nxd5",
                        "why": "Trade knights.",
                        "r": [
                         {
                          "m": "exd5",
                          "w": 100,
                          "why": "White recaptures.",
                          "n": {
                           "m": "Ne7",
                           "why": "The knight heads for g6 or f5.",
                           "r": []
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   },
                   {
                    "m": "Nf5",
                    "w": 10,
                    "why": "White's knight jumps forward.",
                    "n": {
                     "m": "d5",
                     "why": "Strike in the center: the f5 knight is loose.",
                     "r": []
                    }
                   },
                   {
                    "m": "Nb3",
                    "w": 10,
                    "why": "The knight retreats.",
                    "n": {
                     "m": "Bb4",
                     "why": "Pins the c3 knight and hits e4.",
                     "r": []
                    }
                   },
                   {
                    "m": "Nxc6",
                    "w": 5,
                    "why": "White trades.",
                    "n": {
                     "m": "bxc6",
                     "why": "Recapture toward the center.",
                     "r": []
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "Nxc6",
                 "w": 5,
                 "why": "White trades at once.",
                 "n": {
                  "m": "bxc6",
                  "why": "Recapture toward the center.",
                  "r": [
                   {
                    "m": "e5",
                    "w": 100,
                    "why": "White kicks your knight.",
                    "n": {
                     "m": "Qa5+",
                     "why": "Check, and then your queen takes the e5 pawn.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "Bb5",
           "w": 20,
           "why": "The Rossolimo: White pins your knight.",
           "n": {
            "m": "g6",
            "why": "Fianchetto. If White takes on c6 you get the bishop pair.",
            "r": [
             {
              "m": "O-O",
              "w": 50,
              "why": "White castles.",
              "n": {
               "m": "Bg7",
               "why": "Develops.",
               "r": [
                {
                 "m": "Re1",
                 "w": 70,
                 "why": "The rook backs e4.",
                 "n": {
                  "m": "e5",
                  "why": "Takes the center.",
                  "r": []
                 }
                },
                {
                 "m": "c3",
                 "w": 30,
                 "why": "White prepares d4.",
                 "n": {
                  "m": "Nf6",
                  "why": "Develops and hits e4.",
                  "r": []
                 }
                }
               ]
              }
             },
             {
              "m": "Bxc6",
              "w": 50,
              "why": "White gives up the bishop at once.",
              "n": {
               "m": "dxc6",
               "why": "Recapture toward the center. Your pieces get open lines.",
               "r": [
                {
                 "m": "d3",
                 "w": 100,
                 "why": "White guards e4.",
                 "n": {
                  "m": "Bg7",
                  "why": "Develops. You have the two bishops.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "c3",
        "w": 15,
        "why": "The Alapin: White wants to play d4 and recapture with a pawn.",
        "n": {
         "m": "Nf6",
         "why": "Hits e4 at once, before White gets d4 in.",
         "r": [
          {
           "m": "e5",
           "w": 100,
           "why": "White kicks the knight.",
           "n": {
            "m": "Nd5",
            "why": "The knight finds a central square.",
            "r": [
             {
              "m": "d4",
              "w": 100,
              "why": "White builds the center.",
              "n": {
               "m": "cxd4",
               "why": "Take, so White gets no pawn on d4 for free.",
               "r": [
                {
                 "m": "cxd4",
                 "w": 100,
                 "why": "White recaptures.",
                 "n": {
                  "m": "d6",
                  "why": "Hits e5. You develop fast against White's center.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "Nc3",
        "w": 10,
        "why": "The Closed Sicilian: White skips d4.",
        "n": {
         "m": "Nc6",
         "why": "Develops and covers d4.",
         "r": [
          {
           "m": "g3",
           "w": 100,
           "why": "White fianchettoes.",
           "n": {
            "m": "g6",
            "why": "You fianchetto too.",
            "r": [
             {
              "m": "Bg2",
              "w": 100,
              "why": "White's bishop takes the long diagonal.",
              "n": {
               "m": "Bg7",
               "why": "Your bishop takes the long diagonal. ...d6 and ...e6 or ...e5 come next.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       }
      ]
     }
    }
   ]
  }
 },
 {
  "id": "taimanov",
  "name": "Sicilian Taimanov",
  "side": "b",
  "group": "Black vs 1.e4",
  "intro": "You play ...e6 and ...Nc6 and keep your setup flexible: ...Qc7, ...a6 and ...Nf6 come next, and your king's bishop waits to see where it is best. Solid but full of counterplay. Also covers the Closed Sicilian and the Alapin (2.c3).",
  "root": {
   "r": [
    {
     "m": "e4",
     "w": 100,
     "why": "White opens with the king's pawn.",
     "n": {
      "m": "c5",
      "why": "The Sicilian: you fight for d4 from the side and unbalance the game.",
      "r": [
       {
        "m": "Nf3",
        "w": 75,
        "why": "White develops and prepares d4.",
        "n": {
         "m": "e6",
         "why": "Opens the f8 bishop and covers d5.",
         "r": [
          {
           "m": "d4",
           "w": 100,
           "why": "The Open Sicilian.",
           "n": {
            "m": "cxd4",
            "why": "Take. You trade a wing pawn for a central one.",
            "r": [
             {
              "m": "Nxd4",
              "w": 100,
              "why": "White recaptures.",
              "n": {
               "m": "Nc6",
               "why": "The Taimanov: develops and hits d4.",
               "r": [
                {
                 "m": "Nc3",
                 "w": 70,
                 "why": "White develops.",
                 "n": {
                  "m": "Qc7",
                  "why": "The queen eyes e5 and h2 and keeps your options open.",
                  "r": [
                   {
                    "m": "Be3",
                    "w": 45,
                    "why": "White heads for the English Attack.",
                    "n": {
                     "m": "a6",
                     "why": "Keeps White's pieces off b5.",
                     "r": [
                      {
                       "m": "Qd2",
                       "w": 60,
                       "why": "White prepares long castling.",
                       "n": {
                        "m": "Nf6",
                        "why": "Develops.",
                        "r": [
                         {
                          "m": "O-O-O",
                          "w": 100,
                          "why": "White castles long.",
                          "n": {
                           "m": "Bb4",
                           "why": "Pins the c3 knight and hits e4.",
                           "r": [
                            {
                             "m": "f3",
                             "w": 100,
                             "why": "White guards e4.",
                             "n": {
                              "m": "Ne5",
                              "why": "The knight eyes c4 and f3.",
                              "r": []
                             }
                            }
                           ]
                          }
                         }
                        ]
                       }
                      },
                      {
                       "m": "Bd3",
                       "w": 40,
                       "why": "White develops.",
                       "n": {
                        "m": "Nf6",
                        "why": "Develops.",
                        "r": [
                         {
                          "m": "O-O",
                          "w": 100,
                          "why": "White castles.",
                          "n": {
                           "m": "Ne5",
                           "why": "Heads for g4 and c4, and hits the d3 bishop.",
                           "r": [
                            {
                             "m": "h3",
                             "w": 100,
                             "why": "White keeps the knight out of g4.",
                             "n": {
                              "m": "Bc5",
                              "why": "Develops with pressure on d4.",
                              "r": []
                             }
                            }
                           ]
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   },
                   {
                    "m": "Be2",
                    "w": 25,
                    "why": "A quieter setup.",
                    "n": {
                     "m": "a6",
                     "why": "Keeps White's pieces off b5.",
                     "r": [
                      {
                       "m": "O-O",
                       "w": 100,
                       "why": "White castles.",
                       "n": {
                        "m": "Nf6",
                        "why": "Develops.",
                        "r": [
                         {
                          "m": "Be3",
                          "w": 100,
                          "why": "White develops.",
                          "n": {
                           "m": "Bb4",
                           "why": "Pins the knight and hits e4.",
                           "r": []
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   },
                   {
                    "m": "g3",
                    "w": 20,
                    "why": "White fianchettoes.",
                    "n": {
                     "m": "a6",
                     "why": "Keeps White's pieces off b5.",
                     "r": [
                      {
                       "m": "Bg2",
                       "w": 100,
                       "why": "White's bishop takes the long diagonal.",
                       "n": {
                        "m": "Nf6",
                        "why": "Develops.",
                        "r": [
                         {
                          "m": "O-O",
                          "w": 100,
                          "why": "White castles.",
                          "n": {
                           "m": "Nxd4",
                           "why": "Trade, so ...Bc5 comes with tempo.",
                           "r": []
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   },
                   {
                    "m": "f4",
                    "w": 10,
                    "why": "White grabs space.",
                    "n": {
                     "m": "a6",
                     "why": "Keeps White's pieces off b5.",
                     "r": []
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "Nb5",
                 "w": 20,
                 "why": "White's knight heads for d6.",
                 "n": {
                  "m": "d6",
                  "why": "Covers d6.",
                  "r": [
                   {
                    "m": "c4",
                    "w": 100,
                    "why": "White builds a bind.",
                    "n": {
                     "m": "Nf6",
                     "why": "Develops.",
                     "r": [
                      {
                       "m": "N1c3",
                       "w": 100,
                       "why": "White develops.",
                       "n": {
                        "m": "a6",
                        "why": "Kicks the b5 knight.",
                        "r": [
                         {
                          "m": "Na3",
                          "w": 100,
                          "why": "The knight retreats.",
                          "n": {
                           "m": "Be7",
                           "why": "Develops. ...O-O and ...b6 come next.",
                           "r": []
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "Nxc6",
                 "w": 10,
                 "why": "White trades.",
                 "n": {
                  "m": "bxc6",
                  "why": "Recapture toward the center.",
                  "r": [
                   {
                    "m": "Bd3",
                    "w": 100,
                    "why": "White develops.",
                    "n": {
                     "m": "d5",
                     "why": "Takes the center.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "c3",
        "w": 15,
        "why": "The Alapin: White wants to play d4 and recapture with a pawn.",
        "n": {
         "m": "Nf6",
         "why": "Hits e4 at once, before White gets d4 in.",
         "r": [
          {
           "m": "e5",
           "w": 100,
           "why": "White kicks the knight.",
           "n": {
            "m": "Nd5",
            "why": "The knight finds a central square.",
            "r": [
             {
              "m": "d4",
              "w": 100,
              "why": "White builds the center.",
              "n": {
               "m": "cxd4",
               "why": "Take, so White gets no pawn on d4 for free.",
               "r": [
                {
                 "m": "cxd4",
                 "w": 100,
                 "why": "White recaptures.",
                 "n": {
                  "m": "d6",
                  "why": "Hits e5. You develop fast against White's center.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "Nc3",
        "w": 10,
        "why": "The Closed Sicilian: White skips d4.",
        "n": {
         "m": "Nc6",
         "why": "Develops and covers d4.",
         "r": [
          {
           "m": "g3",
           "w": 100,
           "why": "White fianchettoes.",
           "n": {
            "m": "g6",
            "why": "You fianchetto too.",
            "r": [
             {
              "m": "Bg2",
              "w": 100,
              "why": "White's bishop takes the long diagonal.",
              "n": {
               "m": "Bg7",
               "why": "Your bishop takes the long diagonal. ...d6 and ...e6 or ...e5 come next.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       }
      ]
     }
    }
   ]
  }
 },
 {
  "id": "dutch",
  "name": "Dutch Defense (Leningrad)",
  "side": "b",
  "group": "Black vs 1.d4",
  "intro": "You answer 1.d4 with 1...f5, taking e4 from the side, then fianchetto with ...g6 and ...Bg7. It's an aggressive setup with kingside attacking chances: ...d6, ...Qe8 and ...e5 are typical. Covers c4 and g3 setups, 2.Nf3, 2.Bg5, the Staunton Gambit (2.e4) and 2.Nc3.",
  "root": {
   "r": [
    {
     "m": "d4",
     "w": 100,
     "why": "White opens with the queen's pawn.",
     "n": {
      "m": "f5",
      "why": "The Dutch: you control e4 from the side.",
      "r": [
       {
        "m": "c4",
        "w": 40,
        "why": "White takes queenside space.",
        "n": {
         "m": "Nf6",
         "why": "Develops and adds control of e4.",
         "r": [
          {
           "m": "Nc3",
           "w": 40,
           "why": "White develops.",
           "n": {
            "m": "g6",
            "why": "The Leningrad: fianchetto.",
            "r": [
             {
              "m": "Nf3",
              "w": 100,
              "why": "White develops.",
              "n": {
               "m": "Bg7",
               "why": "Develops.",
               "r": [
                {
                 "m": "g3",
                 "w": 70,
                 "why": "White fianchettoes too.",
                 "n": {
                  "m": "O-O",
                  "why": "Castle.",
                  "r": [
                   {
                    "m": "Bg2",
                    "w": 100,
                    "why": "White develops.",
                    "n": {
                     "m": "d6",
                     "why": "Prepares ...e5.",
                     "r": [
                      {
                       "m": "O-O",
                       "w": 100,
                       "why": "White castles.",
                       "n": {
                        "m": "Qe8",
                        "why": "Prepares ...e5 and can swing to h5.",
                        "r": []
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "Bf4",
                 "w": 30,
                 "why": "White develops.",
                 "n": {
                  "m": "O-O",
                  "why": "Castle.",
                  "r": [
                   {
                    "m": "e3",
                    "w": 100,
                    "why": "White develops.",
                    "n": {
                     "m": "d6",
                     "why": "Prepares ...e5.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "g3",
           "w": 60,
           "why": "White fianchettoes.",
           "n": {
            "m": "g6",
            "why": "You fianchetto too.",
            "r": [
             {
              "m": "Bg2",
              "w": 100,
              "why": "White develops.",
              "n": {
               "m": "Bg7",
               "why": "Develops.",
               "r": [
                {
                 "m": "Nf3",
                 "w": 60,
                 "why": "White develops.",
                 "n": {
                  "m": "O-O",
                  "why": "Castle.",
                  "r": [
                   {
                    "m": "O-O",
                    "w": 100,
                    "why": "White castles.",
                    "n": {
                     "m": "d6",
                     "why": "Prepares ...e5.",
                     "r": [
                      {
                       "m": "Nc3",
                       "w": 100,
                       "why": "White develops.",
                       "n": {
                        "m": "Qe8",
                        "why": "Prepares ...e5 and can swing to h5.",
                        "r": [
                         {
                          "m": "d5",
                          "w": 100,
                          "why": "White gains space and stops ...e5 for now.",
                          "n": {
                           "m": "a5",
                           "why": "Takes queenside space and gives your knight c5.",
                           "r": []
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "Nc3",
                 "w": 40,
                 "why": "White develops.",
                 "n": {
                  "m": "O-O",
                  "why": "Castle.",
                  "r": [
                   {
                    "m": "Nf3",
                    "w": 100,
                    "why": "White develops.",
                    "n": {
                     "m": "d6",
                     "why": "Prepares ...e5.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "g3",
        "w": 20,
        "why": "White fianchettoes.",
        "n": {
         "m": "Nf6",
         "why": "Develops.",
         "r": [
          {
           "m": "Bg2",
           "w": 100,
           "why": "White develops.",
           "n": {
            "m": "g6",
            "why": "Fianchetto.",
            "r": [
             {
              "m": "Nf3",
              "w": 60,
              "why": "White develops.",
              "n": {
               "m": "Bg7",
               "why": "Develops.",
               "r": [
                {
                 "m": "O-O",
                 "w": 100,
                 "why": "White castles.",
                 "n": {
                  "m": "O-O",
                  "why": "Castle.",
                  "r": [
                   {
                    "m": "c4",
                    "w": 100,
                    "why": "White takes space.",
                    "n": {
                     "m": "d6",
                     "why": "Prepares ...e5.",
                     "r": [
                      {
                       "m": "Nc3",
                       "w": 100,
                       "why": "White develops.",
                       "n": {
                        "m": "Qe8",
                        "why": "Prepares ...e5 and can swing to h5.",
                        "r": []
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "c4",
              "w": 40,
              "why": "White takes space.",
              "n": {
               "m": "Bg7",
               "why": "Develops.",
               "r": [
                {
                 "m": "Nf3",
                 "w": 100,
                 "why": "White develops.",
                 "n": {
                  "m": "O-O",
                  "why": "Castle.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "Nf3",
        "w": 15,
        "why": "White develops.",
        "n": {
         "m": "Nf6",
         "why": "Develops.",
         "r": [
          {
           "m": "g3",
           "w": 60,
           "why": "White fianchettoes.",
           "n": {
            "m": "g6",
            "why": "Fianchetto.",
            "r": [
             {
              "m": "Bg2",
              "w": 100,
              "why": "White develops.",
              "n": {
               "m": "Bg7",
               "why": "Develops.",
               "r": [
                {
                 "m": "O-O",
                 "w": 100,
                 "why": "White castles.",
                 "n": {
                  "m": "O-O",
                  "why": "Castle.",
                  "r": [
                   {
                    "m": "c4",
                    "w": 100,
                    "why": "White takes space.",
                    "n": {
                     "m": "d6",
                     "why": "Prepares ...e5.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "Bg5",
           "w": 20,
           "why": "White hits f6.",
           "n": {
            "m": "e6",
            "why": "Opens the f8 bishop. ...Be7 breaks the pin.",
            "r": []
           }
          },
          {
           "m": "c4",
           "w": 20,
           "why": "White takes space.",
           "n": {
            "m": "g6",
            "why": "Fianchetto.",
            "r": [
             {
              "m": "Nc3",
              "w": 100,
              "why": "White develops.",
              "n": {
               "m": "Bg7",
               "why": "Develops.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "Bg5",
        "w": 10,
        "why": "White goes after your knight's square.",
        "n": {
         "m": "Nf6",
         "why": "Develops.",
         "r": [
          {
           "m": "Bxf6",
           "w": 60,
           "why": "White trades.",
           "n": {
            "m": "exf6",
            "why": "Recapture toward the center.",
            "r": [
             {
              "m": "e3",
              "w": 100,
              "why": "White develops.",
              "n": {
               "m": "d5",
               "why": "Takes the center.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "Nd2",
           "w": 40,
           "why": "White develops.",
           "n": {
            "m": "g6",
            "why": "Fianchetto.",
            "r": []
           }
          }
         ]
        }
       },
       {
        "m": "e4",
        "w": 10,
        "why": "The Staunton Gambit.",
        "n": {
         "m": "fxe4",
         "why": "Take the pawn.",
         "r": [
          {
           "m": "Nc3",
           "w": 100,
           "why": "White develops and attacks e4.",
           "n": {
            "m": "Nf6",
            "why": "Defends e4.",
            "r": [
             {
              "m": "Bg5",
              "w": 60,
              "why": "White pins the knight.",
              "n": {
               "m": "Nc6",
               "why": "Develops and hits d4.",
               "r": []
              }
             },
             {
              "m": "f3",
              "w": 40,
              "why": "White offers another pawn.",
              "n": {
               "m": "d5",
               "why": "Hold e4 and take the center.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "Nc3",
        "w": 5,
        "why": "White develops.",
        "n": {
         "m": "d5",
         "why": "Takes the center and keeps the knight out of e4.",
         "r": [
          {
           "m": "Bf4",
           "w": 100,
           "why": "White develops.",
           "n": {
            "m": "Nf6",
            "why": "Develops.",
            "r": []
           }
          }
         ]
        }
       }
      ]
     }
    }
   ]
  }
 },
 {
  "id": "grunfeld",
  "name": "Grünfeld Defense",
  "side": "b",
  "group": "Black vs 1.d4",
  "intro": "You let White build a big pawn center, then attack it with ...d5, ...Bg7 and ...c5. Dynamic and very theoretical at the top, but the ideas are clear: pressure d4 with every piece. Covers the Exchange, 4.Nf3 lines, the Bf4 and Bg5 systems, the fianchetto, and White's non-c4 starts (shared with the King's Indian).",
  "root": {
   "r": [
    {
     "m": "d4",
     "w": 100,
     "why": "White opens with the queen's pawn.",
     "n": {
      "m": "Nf6",
      "why": "Develops and keeps White from playing e4 for free.",
      "r": [
       {
        "m": "c4",
        "w": 70,
        "why": "White takes queenside space.",
        "n": {
         "m": "g6",
         "why": "Fianchetto.",
         "r": [
          {
           "m": "Nc3",
           "w": 55,
           "why": "White develops and prepares e4.",
           "n": {
            "m": "d5",
            "why": "The Grünfeld: you strike at the center at once.",
            "r": [
             {
              "m": "cxd5",
              "w": 50,
              "why": "The Exchange Variation.",
              "n": {
               "m": "Nxd5",
               "why": "Recapture.",
               "r": [
                {
                 "m": "e4",
                 "w": 100,
                 "why": "White kicks the knight and builds a big center.",
                 "n": {
                  "m": "Nxc3",
                  "why": "Trade, so White's center is a target.",
                  "r": [
                   {
                    "m": "bxc3",
                    "w": 100,
                    "why": "White recaptures toward the center.",
                    "n": {
                     "m": "Bg7",
                     "why": "Your bishop aims at d4 and c3.",
                     "r": [
                      {
                       "m": "Nf3",
                       "w": 55,
                       "why": "White develops.",
                       "n": {
                        "m": "c5",
                        "why": "Hit d4.",
                        "r": [
                         {
                          "m": "Rb1",
                          "w": 50,
                          "why": "White's rook eyes b7.",
                          "n": {
                           "m": "O-O",
                           "why": "Castle.",
                           "r": [
                            {
                             "m": "Be2",
                             "w": 100,
                             "why": "White develops.",
                             "n": {
                              "m": "cxd4",
                              "why": "Take.",
                              "r": []
                             }
                            }
                           ]
                          }
                         },
                         {
                          "m": "Be3",
                          "w": 50,
                          "why": "White guards d4.",
                          "n": {
                           "m": "Qa5",
                           "why": "Pins c3 and adds pressure.",
                           "r": [
                            {
                             "m": "Qd2",
                             "w": 100,
                             "why": "White guards c3.",
                             "n": {
                              "m": "Nc6",
                              "why": "Develops with pressure on d4.",
                              "r": []
                             }
                            }
                           ]
                          }
                         }
                        ]
                       }
                      },
                      {
                       "m": "Bc4",
                       "w": 30,
                       "why": "White aims at f7.",
                       "n": {
                        "m": "c5",
                        "why": "Hit d4.",
                        "r": [
                         {
                          "m": "Ne2",
                          "w": 100,
                          "why": "White keeps f3 free for the f-pawn.",
                          "n": {
                           "m": "Nc6",
                           "why": "Develops with pressure on d4.",
                           "r": [
                            {
                             "m": "Be3",
                             "w": 100,
                             "why": "White guards d4.",
                             "n": {
                              "m": "O-O",
                              "why": "Castle.",
                              "r": []
                             }
                            }
                           ]
                          }
                         }
                        ]
                       }
                      },
                      {
                       "m": "Be3",
                       "w": 15,
                       "why": "White guards d4.",
                       "n": {
                        "m": "c5",
                        "why": "Hit d4.",
                        "r": [
                         {
                          "m": "Qd2",
                          "w": 100,
                          "why": "White guards c3 and d4.",
                          "n": {
                           "m": "Qa5",
                           "why": "Pins c3 and adds pressure.",
                           "r": []
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "Nf3",
              "w": 25,
              "why": "White develops.",
              "n": {
               "m": "Bg7",
               "why": "Develops.",
               "r": [
                {
                 "m": "Qb3",
                 "w": 40,
                 "why": "White hits d5.",
                 "n": {
                  "m": "dxc4",
                  "why": "Take.",
                  "r": [
                   {
                    "m": "Qxc4",
                    "w": 100,
                    "why": "White recaptures.",
                    "n": {
                     "m": "O-O",
                     "why": "Castle.",
                     "r": [
                      {
                       "m": "e4",
                       "w": 100,
                       "why": "White builds the center.",
                       "n": {
                        "m": "a6",
                        "why": "The Hungarian: prepares ...b5.",
                        "r": []
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "Bf4",
                 "w": 30,
                 "why": "White develops.",
                 "n": {
                  "m": "O-O",
                  "why": "Castle.",
                  "r": [
                   {
                    "m": "e3",
                    "w": 70,
                    "why": "White guards d4.",
                    "n": {
                     "m": "c5",
                     "why": "Hit d4.",
                     "r": []
                    }
                   },
                   {
                    "m": "Rc1",
                    "w": 30,
                    "why": "White eyes the c-file.",
                    "n": {
                     "m": "dxc4",
                     "why": "Take.",
                     "r": []
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "cxd5",
                 "w": 20,
                 "why": "White trades.",
                 "n": {
                  "m": "Nxd5",
                  "why": "Recapture.",
                  "r": [
                   {
                    "m": "e4",
                    "w": 100,
                    "why": "White kicks the knight.",
                    "n": {
                     "m": "Nxc3",
                     "why": "Trade.",
                     "r": [
                      {
                       "m": "bxc3",
                       "w": 100,
                       "why": "White recaptures.",
                       "n": {
                        "m": "c5",
                        "why": "Hit d4.",
                        "r": []
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "Bg5",
                 "w": 10,
                 "why": "White hits f6.",
                 "n": {
                  "m": "Ne4",
                  "why": "Hits the bishop and the c3 knight.",
                  "r": []
                 }
                }
               ]
              }
             },
             {
              "m": "Bf4",
              "w": 10,
              "why": "White develops.",
              "n": {
               "m": "Bg7",
               "why": "Develops.",
               "r": [
                {
                 "m": "e3",
                 "w": 100,
                 "why": "White guards d4.",
                 "n": {
                  "m": "c5",
                  "why": "Hit d4.",
                  "r": [
                   {
                    "m": "dxc5",
                    "w": 60,
                    "why": "White takes.",
                    "n": {
                     "m": "Qa5",
                     "why": "Pins c3 and wins the pawn back.",
                     "r": []
                    }
                   },
                   {
                    "m": "Nf3",
                    "w": 40,
                    "why": "White develops.",
                    "n": {
                     "m": "O-O",
                     "why": "Castle.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "Bg5",
              "w": 10,
              "why": "White hits f6.",
              "n": {
               "m": "Ne4",
               "why": "Hits the bishop.",
               "r": [
                {
                 "m": "Bh4",
                 "w": 50,
                 "why": "The bishop retreats.",
                 "n": {
                  "m": "Nxc3",
                  "why": "Trade.",
                  "r": [
                   {
                    "m": "bxc3",
                    "w": 100,
                    "why": "White recaptures.",
                    "n": {
                     "m": "dxc4",
                     "why": "Take.",
                     "r": []
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "Bf4",
                 "w": 50,
                 "why": "The bishop retreats.",
                 "n": {
                  "m": "Nxc3",
                  "why": "Trade.",
                  "r": [
                   {
                    "m": "bxc3",
                    "w": 100,
                    "why": "White recaptures.",
                    "n": {
                     "m": "c5",
                     "why": "Hit d4.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "e3",
              "w": 5,
              "why": "White plays quietly.",
              "n": {
               "m": "Bg7",
               "why": "Develops.",
               "r": [
                {
                 "m": "Nf3",
                 "w": 100,
                 "why": "White develops.",
                 "n": {
                  "m": "O-O",
                  "why": "Castle.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "g3",
           "w": 15,
           "why": "White fianchettoes.",
           "n": {
            "m": "Bg7",
            "why": "Develops.",
            "r": [
             {
              "m": "Bg2",
              "w": 100,
              "why": "White's bishop takes the long diagonal.",
              "n": {
               "m": "d5",
               "why": "Strike in the center.",
               "r": [
                {
                 "m": "cxd5",
                 "w": 60,
                 "why": "White trades.",
                 "n": {
                  "m": "Nxd5",
                  "why": "Recapture.",
                  "r": [
                   {
                    "m": "e4",
                    "w": 100,
                    "why": "White kicks the knight.",
                    "n": {
                     "m": "Nb6",
                     "why": "The knight retreats.",
                     "r": []
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "Nf3",
                 "w": 40,
                 "why": "White develops.",
                 "n": {
                  "m": "O-O",
                  "why": "Castle.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "Nf3",
           "w": 25,
           "why": "White develops.",
           "n": {
            "m": "Bg7",
            "why": "Develops.",
            "r": [
             {
              "m": "Nc3",
              "w": 50,
              "why": "White develops.",
              "n": {
               "m": "d5",
               "why": "The Grünfeld.",
               "r": []
              }
             },
             {
              "m": "g3",
              "w": 50,
              "why": "White fianchettoes.",
              "n": {
               "m": "O-O",
               "why": "Castle.",
               "r": [
                {
                 "m": "Bg2",
                 "w": 100,
                 "why": "White's bishop takes the long diagonal.",
                 "n": {
                  "m": "d5",
                  "why": "Strike in the center.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "f3",
           "w": 5,
           "why": "White prepares e4.",
           "n": {
            "m": "d5",
            "why": "Strike in the center.",
            "r": [
             {
              "m": "cxd5",
              "w": 100,
              "why": "White trades.",
              "n": {
               "m": "Nxd5",
               "why": "Recapture.",
               "r": [
                {
                 "m": "e4",
                 "w": 100,
                 "why": "White kicks the knight.",
                 "n": {
                  "m": "Nb6",
                  "why": "The knight retreats.",
                  "r": [
                   {
                    "m": "Nc3",
                    "w": 100,
                    "why": "White develops.",
                    "n": {
                     "m": "Bg7",
                     "why": "Develops with pressure on d4.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "Nf3",
        "w": 20,
        "why": "A flexible start.",
        "n": {
         "m": "g6",
         "why": "Fianchetto.",
         "r": [
          {
           "m": "c4",
           "w": 50,
           "why": "White takes space.",
           "n": {
            "m": "Bg7",
            "why": "Takes the long diagonal. Nc3 and e4 lead back to your main lines.",
            "r": []
           }
          },
          {
           "m": "Bf4",
           "w": 30,
           "why": "The London setup.",
           "n": {
            "m": "Bg7",
            "why": "Takes the long diagonal.",
            "r": [
             {
              "m": "e3",
              "w": 100,
              "why": "White builds the London.",
              "n": {
               "m": "O-O",
               "why": "Castle. ...d6 and ...Nh5 can chase the f4 bishop later.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "g3",
           "w": 20,
           "why": "White fianchettoes.",
           "n": {
            "m": "Bg7",
            "why": "Takes the long diagonal.",
            "r": []
           }
          }
         ]
        }
       },
       {
        "m": "Bg5",
        "w": 5,
        "why": "The Trompowsky: White eyes your knight.",
        "n": {
         "m": "Ne4",
         "why": "Hits the bishop and avoids doubled pawns.",
         "r": [
          {
           "m": "Bf4",
           "w": 100,
           "why": "The bishop retreats.",
           "n": {
            "m": "c5",
            "why": "Hits d4 at once.",
            "r": []
           }
          }
         ]
        }
       },
       {
        "m": "Bf4",
        "w": 5,
        "why": "The London.",
        "n": {
         "m": "g6",
         "why": "Fianchetto.",
         "r": [
          {
           "m": "e3",
           "w": 100,
           "why": "White builds the London.",
           "n": {
            "m": "Bg7",
            "why": "Takes the long diagonal. Castling and ...d6 come next.",
            "r": []
           }
          }
         ]
        }
       }
      ]
     }
    }
   ]
  }
 },
 {
  "id": "kid",
  "name": "King's Indian Defense",
  "side": "b",
  "group": "Black vs 1.d4",
  "intro": "You start with 1...Nf6 so White can't take e4 for free, then set up ...g6, ...Bg7, ...d6 and strike with ...e5 (or ...c5 against the Averbakh and Four Pawns). Pairs well with the Pirc against 1.e4.",
  "root": {
   "r": [
    {
     "m": "d4",
     "w": 100,
     "why": "White opens with the queen's pawn.",
     "n": {
      "m": "Nf6",
      "why": "The King's Indian move order. Starting with ...Nf6 keeps White from playing e4 for free.",
      "r": [
       {
        "m": "c4",
        "w": 70,
        "why": "White takes queenside space.",
        "n": {
         "m": "g6",
         "why": "Fianchetto, as in the Modern.",
         "r": [
          {
           "m": "Nc3",
           "w": 70,
           "why": "Development.",
           "n": {
            "m": "Bg7",
            "why": "Takes the long diagonal.",
            "r": [
             {
              "m": "e4",
              "w": 85,
              "why": "The big center.",
              "n": {
               "m": "d6",
               "why": "Controls e5 and prepares ...e5.",
               "r": [
                {
                 "m": "Nf3",
                 "w": 50,
                 "why": "Classical development.",
                 "n": {
                  "m": "O-O",
                  "why": "Castle first.",
                  "r": [
                   {
                    "m": "Be2",
                    "w": 100,
                    "why": "White prepares to castle.",
                    "n": {
                     "m": "e5",
                     "why": "The King's Indian break: hit d4 before White finishes developing.",
                     "r": [
                      {
                       "m": "O-O",
                       "w": 70,
                       "why": "White castles.",
                       "n": {
                        "m": "Nc6",
                        "why": "More pressure on d4.",
                        "r": [
                         {
                          "m": "d5",
                          "w": 100,
                          "why": "White closes the center.",
                          "n": {
                           "m": "Ne7",
                           "why": "The knight heads for the kingside, where your attack with ...Nd7 and ...f5 will come.",
                           "r": []
                          }
                         }
                        ]
                       }
                      },
                      {
                       "m": "d5",
                       "w": 30,
                       "why": "White closes the center right away.",
                       "n": {
                        "m": "a5",
                        "why": "Slows White's queenside push with b4 and gives your knight c5.",
                        "r": []
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "f3",
                 "w": 25,
                 "why": "The Sämisch: White guards e4 and plans Be3 and Qd2.",
                 "n": {
                  "m": "O-O",
                  "why": "Castle.",
                  "r": [
                   {
                    "m": "Be3",
                    "w": 100,
                    "why": "White develops and eyes Qd2.",
                    "n": {
                     "m": "e5",
                     "why": "Strike the center.",
                     "r": [
                      {
                       "m": "d5",
                       "w": 50,
                       "why": "White closes the center.",
                       "n": {
                        "m": "Nh5",
                        "why": "Heads for f4 and prepares ...f5.",
                        "r": []
                       }
                      },
                      {
                       "m": "Nge2",
                       "w": 50,
                       "why": "White keeps the tension.",
                       "n": {
                        "m": "c6",
                        "why": "Gets ready to open lines in the center with ...exd4 and ...d5.",
                        "r": []
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "Be2",
                 "w": 15,
                 "why": "The Averbakh setup: Be2, then Bg5.",
                 "n": {
                  "m": "O-O",
                  "why": "Castle.",
                  "r": [
                   {
                    "m": "Bg5",
                    "w": 100,
                    "why": "The bishop restrains ...e5 and eyes your knight.",
                    "n": {
                     "m": "c5",
                     "why": "Hits d4. This is the main answer to the Averbakh.",
                     "r": []
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "f4",
                 "w": 10,
                 "why": "The Four Pawns Attack: a huge center.",
                 "n": {
                  "m": "O-O",
                  "why": "Castle first.",
                  "r": [
                   {
                    "m": "Nf3",
                    "w": 100,
                    "why": "Supports e5.",
                    "n": {
                     "m": "c5",
                     "why": "Hit the center at once, before it rolls forward.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "Nf3",
              "w": 15,
              "why": "White delays e4.",
              "n": {
               "m": "O-O",
               "why": "Castle.",
               "r": [
                {
                 "m": "e4",
                 "w": 60,
                 "why": "Now the big center.",
                 "n": {
                  "m": "d6",
                  "why": "Same position as the Classical line. ...e5 comes next.",
                  "r": []
                 }
                },
                {
                 "m": "g3",
                 "w": 40,
                 "why": "White fianchettoes too.",
                 "n": {
                  "m": "d6",
                  "why": "Your usual setup. ...Nbd7 and ...e5 come next.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "g3",
           "w": 15,
           "why": "White fianchettoes.",
           "n": {
            "m": "Bg7",
            "why": "Takes the long diagonal.",
            "r": [
             {
              "m": "Bg2",
              "w": 100,
              "why": "White's bishop faces yours.",
              "n": {
               "m": "O-O",
               "why": "Castle.",
               "r": [
                {
                 "m": "Nf3",
                 "w": 100,
                 "why": "Development.",
                 "n": {
                  "m": "d6",
                  "why": "Your usual setup. ...Nbd7 and ...e5 come next.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "Nf3",
           "w": 15,
           "why": "Development.",
           "n": {
            "m": "Bg7",
            "why": "Takes the long diagonal.",
            "r": [
             {
              "m": "Nc3",
              "w": 50,
              "why": "Development.",
              "n": {
               "m": "O-O",
               "why": "Castle. If e4 comes, ...d6 and ...e5 follow.",
               "r": []
              }
             },
             {
              "m": "g3",
              "w": 50,
              "why": "White fianchettoes.",
              "n": {
               "m": "O-O",
               "why": "Castle. ...d6 and ...e5 come next.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "Nf3",
        "w": 20,
        "why": "A flexible start.",
        "n": {
         "m": "g6",
         "why": "Fianchetto.",
         "r": [
          {
           "m": "c4",
           "w": 50,
           "why": "White takes space.",
           "n": {
            "m": "Bg7",
            "why": "Takes the long diagonal. Nc3 and e4 lead back to your main lines.",
            "r": []
           }
          },
          {
           "m": "Bf4",
           "w": 30,
           "why": "The London setup.",
           "n": {
            "m": "Bg7",
            "why": "Takes the long diagonal.",
            "r": [
             {
              "m": "e3",
              "w": 100,
              "why": "White builds the London.",
              "n": {
               "m": "O-O",
               "why": "Castle. ...d6 and ...Nh5 can chase the f4 bishop later.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "g3",
           "w": 20,
           "why": "White fianchettoes.",
           "n": {
            "m": "Bg7",
            "why": "Takes the long diagonal.",
            "r": []
           }
          }
         ]
        }
       },
       {
        "m": "Bg5",
        "w": 5,
        "why": "The Trompowsky: White eyes your knight.",
        "n": {
         "m": "Ne4",
         "why": "Hits the bishop and avoids doubled pawns.",
         "r": [
          {
           "m": "Bf4",
           "w": 100,
           "why": "The bishop retreats.",
           "n": {
            "m": "c5",
            "why": "Hits d4 at once.",
            "r": []
           }
          }
         ]
        }
       },
       {
        "m": "Bf4",
        "w": 5,
        "why": "The London.",
        "n": {
         "m": "g6",
         "why": "Fianchetto.",
         "r": [
          {
           "m": "e3",
           "w": 100,
           "why": "White builds the London.",
           "n": {
            "m": "Bg7",
            "why": "Takes the long diagonal. Castling and ...d6 come next.",
            "r": []
           }
          }
         ]
        }
       }
      ]
     }
    }
   ]
  }
 },
 {
  "id": "benoni",
  "name": "Modern Benoni",
  "side": "b",
  "group": "Black vs 1.d4",
  "intro": "You hit d4 with ...c5, let White push to d5, then trade on d5 to get a queenside pawn majority and a fianchettoed bishop. Sharp and unbalanced: White has more center, you have open lines and quick counterplay with ...Re8, ...a6 and ...b5. Also covers 3.Nf3, the Trompowsky, the London and 2.Nf3.",
  "root": {
   "r": [
    {
     "m": "d4",
     "w": 100,
     "why": "White opens with the queen's pawn.",
     "n": {
      "m": "Nf6",
      "why": "Develops and keeps White from playing e4 for free.",
      "r": [
       {
        "m": "c4",
        "w": 70,
        "why": "White takes queenside space.",
        "n": {
         "m": "c5",
         "why": "Hit d4 from the side.",
         "r": [
          {
           "m": "d5",
           "w": 75,
           "why": "White pushes past.",
           "n": {
            "m": "e6",
            "why": "Challenge the d5 pawn.",
            "r": [
             {
              "m": "Nc3",
              "w": 75,
              "why": "White develops and supports d5.",
              "n": {
               "m": "exd5",
               "why": "Take. This opens the e-file for your rook.",
               "r": [
                {
                 "m": "cxd5",
                 "w": 100,
                 "why": "White recaptures.",
                 "n": {
                  "m": "d6",
                  "why": "Controls e5 and opens the c8 bishop.",
                  "r": [
                   {
                    "m": "e4",
                    "w": 60,
                    "why": "White builds a big center.",
                    "n": {
                     "m": "g6",
                     "why": "Fianchetto: your bishop will press the long diagonal.",
                     "r": [
                      {
                       "m": "Nf3",
                       "w": 50,
                       "why": "White develops.",
                       "n": {
                        "m": "Bg7",
                        "why": "Develops.",
                        "r": [
                         {
                          "m": "Be2",
                          "w": 100,
                          "why": "White develops.",
                          "n": {
                           "m": "O-O",
                           "why": "Castle.",
                           "r": [
                            {
                             "m": "O-O",
                             "w": 100,
                             "why": "White castles.",
                             "n": {
                              "m": "Re8",
                              "why": "The rook hits e4 down the open file.",
                              "r": [
                               {
                                "m": "Nd2",
                                "w": 100,
                                "why": "White guards e4.",
                                "n": {
                                 "m": "Na6",
                                 "why": "The knight heads for c7 to support ...b5.",
                                 "r": []
                                }
                               }
                              ]
                             }
                            }
                           ]
                          }
                         }
                        ]
                       }
                      },
                      {
                       "m": "f4",
                       "w": 30,
                       "why": "The Taimanov Attack: White wants e5.",
                       "n": {
                        "m": "Bg7",
                        "why": "Develops.",
                        "r": [
                         {
                          "m": "Bb5+",
                          "w": 100,
                          "why": "White checks.",
                          "n": {
                           "m": "Nfd7",
                           "why": "Block with the knight. ...a6 and ...O-O come next.",
                           "r": [
                            {
                             "m": "a4",
                             "w": 100,
                             "why": "White stops ...a6 and ...b5 ideas.",
                             "n": {
                              "m": "O-O",
                              "why": "Castle.",
                              "r": []
                             }
                            }
                           ]
                          }
                         }
                        ]
                       }
                      },
                      {
                       "m": "h3",
                       "w": 20,
                       "why": "White keeps your pieces off g4.",
                       "n": {
                        "m": "Bg7",
                        "why": "Develops.",
                        "r": [
                         {
                          "m": "Nf3",
                          "w": 100,
                          "why": "White develops.",
                          "n": {
                           "m": "O-O",
                           "why": "Castle.",
                           "r": [
                            {
                             "m": "Bd3",
                             "w": 100,
                             "why": "White develops.",
                             "n": {
                              "m": "b5",
                              "why": "Take queenside space at once.",
                              "r": []
                             }
                            }
                           ]
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   },
                   {
                    "m": "Nf3",
                    "w": 40,
                    "why": "White develops first.",
                    "n": {
                     "m": "g6",
                     "why": "Fianchetto.",
                     "r": [
                      {
                       "m": "g3",
                       "w": 40,
                       "why": "White fianchettoes too.",
                       "n": {
                        "m": "Bg7",
                        "why": "Develops.",
                        "r": [
                         {
                          "m": "Bg2",
                          "w": 100,
                          "why": "White develops.",
                          "n": {
                           "m": "O-O",
                           "why": "Castle.",
                           "r": [
                            {
                             "m": "O-O",
                             "w": 100,
                             "why": "White castles.",
                             "n": {
                              "m": "Re8",
                              "why": "The rook takes the open e-file.",
                              "r": []
                             }
                            }
                           ]
                          }
                         }
                        ]
                       }
                      },
                      {
                       "m": "Bf4",
                       "w": 30,
                       "why": "White hits d6.",
                       "n": {
                        "m": "Bg7",
                        "why": "Develops and defends d6 indirectly.",
                        "r": [
                         {
                          "m": "Qa4+",
                          "w": 100,
                          "why": "White checks.",
                          "n": {
                           "m": "Bd7",
                           "why": "Block and offer to trade.",
                           "r": []
                          }
                         }
                        ]
                       }
                      },
                      {
                       "m": "e4",
                       "w": 30,
                       "why": "White builds a big center.",
                       "n": {
                        "m": "Bg7",
                        "why": "Develops.",
                        "r": []
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "Nf3",
              "w": 20,
              "why": "White develops first.",
              "n": {
               "m": "exd5",
               "why": "Take.",
               "r": [
                {
                 "m": "cxd5",
                 "w": 100,
                 "why": "White recaptures.",
                 "n": {
                  "m": "d6",
                  "why": "Controls e5.",
                  "r": [
                   {
                    "m": "Nc3",
                    "w": 100,
                    "why": "White develops.",
                    "n": {
                     "m": "g6",
                     "why": "Fianchetto. Back to the main lines.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "g3",
              "w": 5,
              "why": "White fianchettoes.",
              "n": {
               "m": "exd5",
               "why": "Take.",
               "r": [
                {
                 "m": "cxd5",
                 "w": 100,
                 "why": "White recaptures.",
                 "n": {
                  "m": "d6",
                  "why": "Controls e5.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "Nf3",
           "w": 15,
           "why": "White develops.",
           "n": {
            "m": "cxd4",
            "why": "Take.",
            "r": [
             {
              "m": "Nxd4",
              "w": 100,
              "why": "White recaptures.",
              "n": {
               "m": "e6",
               "why": "Opens the f8 bishop.",
               "r": [
                {
                 "m": "Nc3",
                 "w": 50,
                 "why": "White develops.",
                 "n": {
                  "m": "Bb4",
                  "why": "Pins the knight and hits e4.",
                  "r": []
                 }
                },
                {
                 "m": "g3",
                 "w": 50,
                 "why": "White fianchettoes.",
                 "n": {
                  "m": "d5",
                  "why": "Take the center while White's bishop is still at home.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "e3",
           "w": 5,
           "why": "White guards d4.",
           "n": {
            "m": "g6",
            "why": "Fianchetto.",
            "r": []
           }
          },
          {
           "m": "dxc5",
           "w": 5,
           "why": "White takes.",
           "n": {
            "m": "e6",
            "why": "Opens the f8 bishop to take back on c5.",
            "r": []
           }
          }
         ]
        }
       },
       {
        "m": "Nf3",
        "w": 20,
        "why": "A flexible start.",
        "n": {
         "m": "c5",
         "why": "Hit d4 from the side.",
         "r": [
          {
           "m": "d5",
           "w": 40,
           "why": "White pushes past.",
           "n": {
            "m": "e6",
            "why": "Challenge d5.",
            "r": [
             {
              "m": "c4",
              "w": 60,
              "why": "White supports d5.",
              "n": {
               "m": "exd5",
               "why": "Take.",
               "r": [
                {
                 "m": "cxd5",
                 "w": 100,
                 "why": "White recaptures.",
                 "n": {
                  "m": "d6",
                  "why": "Controls e5. Back to the Benoni.",
                  "r": []
                 }
                }
               ]
              }
             },
             {
              "m": "Nc3",
              "w": 40,
              "why": "White develops.",
              "n": {
               "m": "exd5",
               "why": "Take.",
               "r": [
                {
                 "m": "Nxd5",
                 "w": 100,
                 "why": "White recaptures with the knight.",
                 "n": {
                  "m": "Nxd5",
                  "why": "Trade.",
                  "r": [
                   {
                    "m": "Qxd5",
                    "w": 100,
                    "why": "White recaptures.",
                    "n": {
                     "m": "Nc6",
                     "why": "Develops.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "e3",
           "w": 30,
           "why": "White guards d4.",
           "n": {
            "m": "e6",
            "why": "Opens the f8 bishop. A fianchetto here would let White grab c5 with dxc5.",
            "r": []
           }
          },
          {
           "m": "c3",
           "w": 20,
           "why": "White guards d4.",
           "n": {
            "m": "e6",
            "why": "Opens the f8 bishop. A fianchetto here would let White grab c5 with dxc5.",
            "r": []
           }
          },
          {
           "m": "c4",
           "w": 10,
           "why": "White plays c4.",
           "n": {
            "m": "cxd4",
            "why": "Take.",
            "r": [
             {
              "m": "Nxd4",
              "w": 100,
              "why": "White recaptures.",
              "n": {
               "m": "e6",
               "why": "Opens the f8 bishop.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "Bg5",
        "w": 5,
        "why": "The Trompowsky: White eyes your knight.",
        "n": {
         "m": "Ne4",
         "why": "Hits the bishop and avoids doubled pawns.",
         "r": [
          {
           "m": "Bf4",
           "w": 100,
           "why": "The bishop retreats.",
           "n": {
            "m": "c5",
            "why": "Hits d4 at once.",
            "r": []
           }
          }
         ]
        }
       },
       {
        "m": "Bf4",
        "w": 5,
        "why": "The London.",
        "n": {
         "m": "c5",
         "why": "Hit d4 from the side.",
         "r": [
          {
           "m": "e3",
           "w": 60,
           "why": "White builds the London.",
           "n": {
            "m": "Qb6",
            "why": "Hits b2.",
            "r": [
             {
              "m": "Nc3",
              "w": 100,
              "why": "White develops and guards b2 indirectly.",
              "n": {
               "m": "e6",
               "why": "Opens the f8 bishop.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "d5",
           "w": 40,
           "why": "White pushes past.",
           "n": {
            "m": "Qb6",
            "why": "Hits b2.",
            "r": []
           }
          }
         ]
        }
       }
      ]
     }
    }
   ]
  }
 },
 {
  "id": "nimzo",
  "name": "Nimzo-Indian Defense",
  "side": "b",
  "group": "Black vs 1.d4",
  "intro": "After 1.d4 Nf6 2.c4 e6 3.Nc3 you pin the knight with ...Bb4, so White can't build a big center with e4. Often you give up the bishop to saddle White with doubled pawns. One of the most respected defenses. Pairs with the Queen's Indian, which covers 3.Nf3. Also covers 3.g3 and White's non-c4 starts.",
  "root": {
   "r": [
    {
     "m": "d4",
     "w": 100,
     "why": "White opens with the queen's pawn.",
     "n": {
      "m": "Nf6",
      "why": "Develops and keeps White from playing e4 for free.",
      "r": [
       {
        "m": "c4",
        "w": 75,
        "why": "White takes queenside space.",
        "n": {
         "m": "e6",
         "why": "Opens the f8 bishop. ...Bb4 or ...b6 comes next, depending on White's knight.",
         "r": [
          {
           "m": "Nc3",
           "w": 55,
           "why": "White develops and prepares e4.",
           "n": {
            "m": "Bb4",
            "why": "The Nimzo-Indian: you pin the knight so White can't play e4 easily.",
            "r": [
             {
              "m": "e3",
              "w": 35,
              "why": "The Rubinstein: White develops calmly.",
              "n": {
               "m": "O-O",
               "why": "Castle.",
               "r": [
                {
                 "m": "Bd3",
                 "w": 60,
                 "why": "White develops.",
                 "n": {
                  "m": "d5",
                  "why": "Take the center.",
                  "r": [
                   {
                    "m": "Nf3",
                    "w": 100,
                    "why": "White develops.",
                    "n": {
                     "m": "c5",
                     "why": "Hit d4.",
                     "r": [
                      {
                       "m": "O-O",
                       "w": 100,
                       "why": "White castles.",
                       "n": {
                        "m": "Nc6",
                        "why": "Develops with more pressure on d4.",
                        "r": [
                         {
                          "m": "a3",
                          "w": 100,
                          "why": "White asks the bishop.",
                          "n": {
                           "m": "Bxc3",
                           "why": "Take, giving White doubled pawns.",
                           "r": [
                            {
                             "m": "bxc3",
                             "w": 100,
                             "why": "White recaptures.",
                             "n": {
                              "m": "dxc4",
                              "why": "Take.",
                              "r": [
                               {
                                "m": "Bxc4",
                                "w": 100,
                                "why": "White recaptures.",
                                "n": {
                                 "m": "Qc7",
                                 "why": "Prepares ...e5.",
                                 "r": []
                                }
                               }
                              ]
                             }
                            }
                           ]
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "Ne2",
                 "w": 25,
                 "why": "White keeps the c3 knight protected.",
                 "n": {
                  "m": "d5",
                  "why": "Take the center.",
                  "r": [
                   {
                    "m": "a3",
                    "w": 100,
                    "why": "White asks the bishop.",
                    "n": {
                     "m": "Be7",
                     "why": "Keep the bishop. White's e2 knight is a bit clumsy.",
                     "r": [
                      {
                       "m": "cxd5",
                       "w": 100,
                       "why": "White trades pawns.",
                       "n": {
                        "m": "exd5",
                        "why": "Recapture. Your c8 bishop is free.",
                        "r": []
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "Nf3",
                 "w": 15,
                 "why": "White develops.",
                 "n": {
                  "m": "d5",
                  "why": "Take the center.",
                  "r": [
                   {
                    "m": "Bd3",
                    "w": 100,
                    "why": "White develops.",
                    "n": {
                     "m": "c5",
                     "why": "Hit d4.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "Qc2",
              "w": 35,
              "why": "The Classical: White avoids doubled pawns.",
              "n": {
               "m": "O-O",
               "why": "Castle.",
               "r": [
                {
                 "m": "a3",
                 "w": 70,
                 "why": "White asks the bishop.",
                 "n": {
                  "m": "Bxc3+",
                  "why": "Take.",
                  "r": [
                   {
                    "m": "Qxc3",
                    "w": 100,
                    "why": "White recaptures with the queen.",
                    "n": {
                     "m": "b6",
                     "why": "Prepares ...Bb7 to fight for e4.",
                     "r": [
                      {
                       "m": "Bg5",
                       "w": 50,
                       "why": "White pins the knight.",
                       "n": {
                        "m": "Bb7",
                        "why": "Develops on the long diagonal.",
                        "r": [
                         {
                          "m": "f3",
                          "w": 100,
                          "why": "White guards e4.",
                          "n": {
                           "m": "h6",
                           "why": "Asks the bishop.",
                           "r": []
                          }
                         }
                        ]
                       }
                      },
                      {
                       "m": "Nf3",
                       "w": 30,
                       "why": "White develops.",
                       "n": {
                        "m": "Bb7",
                        "why": "Develops on the long diagonal.",
                        "r": [
                         {
                          "m": "e3",
                          "w": 100,
                          "why": "White develops.",
                          "n": {
                           "m": "d6",
                           "why": "Controls e5.",
                           "r": []
                          }
                         }
                        ]
                       }
                      },
                      {
                       "m": "f3",
                       "w": 20,
                       "why": "White guards e4 at once.",
                       "n": {
                        "m": "d5",
                        "why": "Take the center.",
                        "r": []
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "Nf3",
                 "w": 20,
                 "why": "White develops.",
                 "n": {
                  "m": "d5",
                  "why": "Take the center.",
                  "r": [
                   {
                    "m": "a3",
                    "w": 100,
                    "why": "White asks the bishop.",
                    "n": {
                     "m": "Bxc3+",
                     "why": "Take.",
                     "r": []
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "e4",
                 "w": 10,
                 "why": "White takes the center.",
                 "n": {
                  "m": "d5",
                  "why": "Strike back at once.",
                  "r": []
                 }
                }
               ]
              }
             },
             {
              "m": "f3",
              "w": 10,
              "why": "White prepares e4.",
              "n": {
               "m": "d5",
               "why": "Take the center first.",
               "r": [
                {
                 "m": "a3",
                 "w": 100,
                 "why": "White asks the bishop.",
                 "n": {
                  "m": "Bxc3+",
                  "why": "Take, giving White doubled pawns.",
                  "r": [
                   {
                    "m": "bxc3",
                    "w": 100,
                    "why": "White recaptures.",
                    "n": {
                     "m": "c5",
                     "why": "Hit the center.",
                     "r": [
                      {
                       "m": "cxd5",
                       "w": 100,
                       "why": "White trades pawns.",
                       "n": {
                        "m": "Nxd5",
                        "why": "Recapture with the knight.",
                        "r": [
                         {
                          "m": "dxc5",
                          "w": 100,
                          "why": "White takes.",
                          "n": {
                           "m": "f5",
                           "why": "Keeps White from playing e4.",
                           "r": []
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "a3",
              "w": 5,
              "why": "The Sämisch: White asks the bishop at once.",
              "n": {
               "m": "Bxc3+",
               "why": "Take, giving White doubled pawns.",
               "r": [
                {
                 "m": "bxc3",
                 "w": 100,
                 "why": "White recaptures.",
                 "n": {
                  "m": "c5",
                  "why": "Hit the center.",
                  "r": [
                   {
                    "m": "e3",
                    "w": 60,
                    "why": "White develops.",
                    "n": {
                     "m": "Nc6",
                     "why": "Develops with pressure on d4.",
                     "r": []
                    }
                   },
                   {
                    "m": "f3",
                    "w": 40,
                    "why": "White prepares e4.",
                    "n": {
                     "m": "d5",
                     "why": "Take the center first.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "Bg5",
              "w": 5,
              "why": "The Leningrad: White pins the knight.",
              "n": {
               "m": "h6",
               "why": "Ask the bishop.",
               "r": [
                {
                 "m": "Bh4",
                 "w": 100,
                 "why": "White keeps the pin.",
                 "n": {
                  "m": "c5",
                  "why": "Hit d4.",
                  "r": [
                   {
                    "m": "d5",
                    "w": 100,
                    "why": "White gains space.",
                    "n": {
                     "m": "d6",
                     "why": "Controls e5.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "Nf3",
              "w": 10,
              "why": "White develops.",
              "n": {
               "m": "O-O",
               "why": "Castle.",
               "r": [
                {
                 "m": "Bg5",
                 "w": 50,
                 "why": "White pins the knight.",
                 "n": {
                  "m": "c5",
                  "why": "Hit d4.",
                  "r": []
                 }
                },
                {
                 "m": "e3",
                 "w": 30,
                 "why": "White develops.",
                 "n": {
                  "m": "d5",
                  "why": "Take the center.",
                  "r": []
                 }
                },
                {
                 "m": "Qc2",
                 "w": 20,
                 "why": "White avoids doubled pawns.",
                 "n": {
                  "m": "d5",
                  "why": "Take the center.",
                  "r": []
                 }
                }
               ]
              }
             },
             {
              "m": "g3",
              "w": 5,
              "why": "White fianchettoes.",
              "n": {
               "m": "O-O",
               "why": "Castle.",
               "r": [
                {
                 "m": "Bg2",
                 "w": 100,
                 "why": "White's bishop takes the long diagonal.",
                 "n": {
                  "m": "d5",
                  "why": "Take the center.",
                  "r": [
                   {
                    "m": "Nf3",
                    "w": 100,
                    "why": "White develops.",
                    "n": {
                     "m": "dxc4",
                     "why": "Take the pawn.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "Nf3",
           "w": 35,
           "why": "White develops but skips Nc3.",
           "n": {
            "m": "b6",
            "why": "The Queen's Indian: your bishop goes to b7 or a6. Add the Queen's Indian for the full lines.",
            "r": []
           }
          },
          {
           "m": "g3",
           "w": 10,
           "why": "White heads for a Catalan.",
           "n": {
            "m": "d5",
            "why": "Take the center.",
            "r": [
             {
              "m": "Bg2",
              "w": 100,
              "why": "White's bishop takes the long diagonal.",
              "n": {
               "m": "Be7",
               "why": "Develops.",
               "r": [
                {
                 "m": "Nf3",
                 "w": 100,
                 "why": "White develops.",
                 "n": {
                  "m": "O-O",
                  "why": "Castle.",
                  "r": [
                   {
                    "m": "O-O",
                    "w": 100,
                    "why": "White castles.",
                    "n": {
                     "m": "dxc4",
                     "why": "Take the pawn. ...a6 and ...b5 can try to hold it.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "Nf3",
        "w": 15,
        "why": "White develops first.",
        "n": {
         "m": "e6",
         "why": "Opens the f8 bishop.",
         "r": [
          {
           "m": "c4",
           "w": 50,
           "why": "White plays c4.",
           "n": {
            "m": "b6",
            "why": "The Queen's Indian setup.",
            "r": []
           }
          },
          {
           "m": "Bg5",
           "w": 20,
           "why": "The Torre Attack.",
           "n": {
            "m": "h6",
            "why": "Ask the bishop.",
            "r": [
             {
              "m": "Bh4",
              "w": 50,
              "why": "White keeps the pin.",
              "n": {
               "m": "c5",
               "why": "Hit d4.",
               "r": []
              }
             },
             {
              "m": "Bxf6",
              "w": 50,
              "why": "White trades.",
              "n": {
               "m": "Qxf6",
               "why": "Recapture. You have the bishop pair.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "g3",
           "w": 15,
           "why": "White fianchettoes.",
           "n": {
            "m": "b6",
            "why": "Your bishop goes to b7 to face White's.",
            "r": [
             {
              "m": "Bg2",
              "w": 100,
              "why": "White's bishop takes the long diagonal.",
              "n": {
               "m": "Bb7",
               "why": "Develops.",
               "r": [
                {
                 "m": "O-O",
                 "w": 100,
                 "why": "White castles.",
                 "n": {
                  "m": "Be7",
                  "why": "Develops and gets ready to castle.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "Bf4",
           "w": 15,
           "why": "The London setup.",
           "n": {
            "m": "c5",
            "why": "Hit d4 from the side.",
            "r": [
             {
              "m": "e3",
              "w": 100,
              "why": "White builds the London.",
              "n": {
               "m": "Nc6",
               "why": "Develops with more pressure on d4.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "Bf4",
        "w": 5,
        "why": "The London System.",
        "n": {
         "m": "e6",
         "why": "Opens the f8 bishop.",
         "r": [
          {
           "m": "e3",
           "w": 60,
           "why": "White builds the London.",
           "n": {
            "m": "c5",
            "why": "Hit d4 from the side.",
            "r": [
             {
              "m": "c3",
              "w": 100,
              "why": "White holds d4.",
              "n": {
               "m": "Nc6",
               "why": "Develops with more pressure on d4.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "Nf3",
           "w": 40,
           "why": "White develops.",
           "n": {
            "m": "c5",
            "why": "Hit d4 from the side.",
            "r": [
             {
              "m": "e3",
              "w": 100,
              "why": "White builds the London.",
              "n": {
               "m": "Nc6",
               "why": "Develops with more pressure on d4.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "Bg5",
        "w": 5,
        "why": "The Trompowsky.",
        "n": {
         "m": "e6",
         "why": "Opens the f8 bishop. If White takes on f6, your queen recaptures.",
         "r": [
          {
           "m": "e4",
           "w": 70,
           "why": "White takes the center.",
           "n": {
            "m": "h6",
            "why": "Ask the bishop.",
            "r": [
             {
              "m": "Bxf6",
              "w": 100,
              "why": "White trades.",
              "n": {
               "m": "Qxf6",
               "why": "Recapture. You have the bishop pair.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "Nf3",
           "w": 30,
           "why": "White develops.",
           "n": {
            "m": "h6",
            "why": "Ask the bishop.",
            "r": [
             {
              "m": "Bh4",
              "w": 50,
              "why": "White keeps the pin.",
              "n": {
               "m": "c5",
               "why": "Hit d4.",
               "r": []
              }
             },
             {
              "m": "Bxf6",
              "w": 50,
              "why": "White trades.",
              "n": {
               "m": "Qxf6",
               "why": "Recapture. You have the bishop pair.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       }
      ]
     }
    }
   ]
  }
 },
 {
  "id": "qid",
  "name": "Queen's Indian Defense",
  "side": "b",
  "group": "Black vs 1.d4",
  "intro": "When White plays 3.Nf3 to avoid the Nimzo-Indian pin, you answer 3...b6 and fight for e4 with your bishop on b7 or a6. Solid and flexible. Pairs with the Nimzo-Indian, which covers 3.Nc3. Also covers 3.g3 and White's non-c4 starts.",
  "root": {
   "r": [
    {
     "m": "d4",
     "w": 100,
     "why": "White opens with the queen's pawn.",
     "n": {
      "m": "Nf6",
      "why": "Develops and keeps White from playing e4 for free.",
      "r": [
       {
        "m": "c4",
        "w": 75,
        "why": "White takes queenside space.",
        "n": {
         "m": "e6",
         "why": "Opens the f8 bishop. ...Bb4 or ...b6 comes next, depending on White's knight.",
         "r": [
          {
           "m": "Nc3",
           "w": 55,
           "why": "White develops and prepares e4.",
           "n": {
            "m": "Bb4",
            "why": "The Nimzo-Indian pin. Add the Nimzo-Indian for the full lines.",
            "r": []
           }
          },
          {
           "m": "Nf3",
           "w": 35,
           "why": "White develops but skips Nc3.",
           "n": {
            "m": "b6",
            "why": "The Queen's Indian: your bishop goes to b7 or a6 to fight for e4.",
            "r": [
             {
              "m": "g3",
              "w": 55,
              "why": "White fianchettoes.",
              "n": {
               "m": "Ba6",
               "why": "Hits c4.",
               "r": [
                {
                 "m": "b3",
                 "w": 70,
                 "why": "White guards c4.",
                 "n": {
                  "m": "Bb4+",
                  "why": "Check, to disturb White's pieces.",
                  "r": [
                   {
                    "m": "Bd2",
                    "w": 100,
                    "why": "White blocks.",
                    "n": {
                     "m": "Be7",
                     "why": "Retreat. White's bishop on d2 is now a bit awkward.",
                     "r": [
                      {
                       "m": "Bg2",
                       "w": 100,
                       "why": "White develops.",
                       "n": {
                        "m": "c6",
                        "why": "Prepares ...d5.",
                        "r": [
                         {
                          "m": "Bc3",
                          "w": 60,
                          "why": "White develops.",
                          "n": {
                           "m": "d5",
                           "why": "Take the center.",
                           "r": []
                          }
                         },
                         {
                          "m": "O-O",
                          "w": 40,
                          "why": "White castles.",
                          "n": {
                           "m": "d5",
                           "why": "Take the center.",
                           "r": []
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "Qa4",
                 "w": 15,
                 "why": "White guards c4 with the queen.",
                 "n": {
                  "m": "c5",
                  "why": "Hit d4.",
                  "r": [
                   {
                    "m": "Bg2",
                    "w": 100,
                    "why": "White develops.",
                    "n": {
                     "m": "Bb7",
                     "why": "The bishop returns to the long diagonal.",
                     "r": []
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "Nbd2",
                 "w": 15,
                 "why": "White guards c4 with the knight.",
                 "n": {
                  "m": "Bb7",
                  "why": "The bishop returns to the long diagonal.",
                  "r": [
                   {
                    "m": "Bg2",
                    "w": 100,
                    "why": "White develops.",
                    "n": {
                     "m": "c5",
                     "why": "Hit d4.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "a3",
              "w": 25,
              "why": "The Petrosian: White stops ...Bb4.",
              "n": {
               "m": "Bb7",
               "why": "Develops on the long diagonal.",
               "r": [
                {
                 "m": "Nc3",
                 "w": 100,
                 "why": "White develops.",
                 "n": {
                  "m": "d5",
                  "why": "Take the center.",
                  "r": [
                   {
                    "m": "cxd5",
                    "w": 100,
                    "why": "White trades pawns.",
                    "n": {
                     "m": "Nxd5",
                     "why": "Recapture with the knight.",
                     "r": [
                      {
                       "m": "e3",
                       "w": 50,
                       "why": "White develops.",
                       "n": {
                        "m": "Be7",
                        "why": "Develops.",
                        "r": []
                       }
                      },
                      {
                       "m": "Qc2",
                       "w": 50,
                       "why": "White hits h7 and c-file ideas.",
                       "n": {
                        "m": "Nxc3",
                        "why": "Trade.",
                        "r": [
                         {
                          "m": "bxc3",
                          "w": 100,
                          "why": "White recaptures.",
                          "n": {
                           "m": "Be7",
                           "why": "Develops.",
                           "r": []
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "Nc3",
              "w": 15,
              "why": "White develops.",
              "n": {
               "m": "Bb4",
               "why": "Pins the knight, as in the Nimzo-Indian.",
               "r": [
                {
                 "m": "Bg5",
                 "w": 50,
                 "why": "White pins your knight.",
                 "n": {
                  "m": "Bb7",
                  "why": "Develops on the long diagonal.",
                  "r": []
                 }
                },
                {
                 "m": "Qc2",
                 "w": 30,
                 "why": "White avoids doubled pawns.",
                 "n": {
                  "m": "Bb7",
                  "why": "Develops on the long diagonal.",
                  "r": []
                 }
                },
                {
                 "m": "e3",
                 "w": 20,
                 "why": "White develops.",
                 "n": {
                  "m": "Bb7",
                  "why": "Develops on the long diagonal.",
                  "r": []
                 }
                }
               ]
              }
             },
             {
              "m": "e3",
              "w": 5,
              "why": "White plays quietly.",
              "n": {
               "m": "Bb7",
               "why": "Develops on the long diagonal.",
               "r": [
                {
                 "m": "Bd3",
                 "w": 100,
                 "why": "White develops.",
                 "n": {
                  "m": "d5",
                  "why": "Take the center.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "g3",
           "w": 10,
           "why": "White heads for a Catalan.",
           "n": {
            "m": "d5",
            "why": "Take the center.",
            "r": [
             {
              "m": "Bg2",
              "w": 100,
              "why": "White's bishop takes the long diagonal.",
              "n": {
               "m": "Be7",
               "why": "Develops.",
               "r": [
                {
                 "m": "Nf3",
                 "w": 100,
                 "why": "White develops.",
                 "n": {
                  "m": "O-O",
                  "why": "Castle.",
                  "r": [
                   {
                    "m": "O-O",
                    "w": 100,
                    "why": "White castles.",
                    "n": {
                     "m": "dxc4",
                     "why": "Take the pawn. ...a6 and ...b5 can try to hold it.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "Nf3",
        "w": 15,
        "why": "White develops first.",
        "n": {
         "m": "e6",
         "why": "Opens the f8 bishop.",
         "r": [
          {
           "m": "c4",
           "w": 50,
           "why": "White plays c4.",
           "n": {
            "m": "b6",
            "why": "The Queen's Indian setup.",
            "r": []
           }
          },
          {
           "m": "Bg5",
           "w": 20,
           "why": "The Torre Attack.",
           "n": {
            "m": "h6",
            "why": "Ask the bishop.",
            "r": [
             {
              "m": "Bh4",
              "w": 50,
              "why": "White keeps the pin.",
              "n": {
               "m": "c5",
               "why": "Hit d4.",
               "r": []
              }
             },
             {
              "m": "Bxf6",
              "w": 50,
              "why": "White trades.",
              "n": {
               "m": "Qxf6",
               "why": "Recapture. You have the bishop pair.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "g3",
           "w": 15,
           "why": "White fianchettoes.",
           "n": {
            "m": "b6",
            "why": "Your bishop goes to b7 to face White's.",
            "r": [
             {
              "m": "Bg2",
              "w": 100,
              "why": "White's bishop takes the long diagonal.",
              "n": {
               "m": "Bb7",
               "why": "Develops.",
               "r": [
                {
                 "m": "O-O",
                 "w": 100,
                 "why": "White castles.",
                 "n": {
                  "m": "Be7",
                  "why": "Develops and gets ready to castle.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "Bf4",
           "w": 15,
           "why": "The London setup.",
           "n": {
            "m": "c5",
            "why": "Hit d4 from the side.",
            "r": [
             {
              "m": "e3",
              "w": 100,
              "why": "White builds the London.",
              "n": {
               "m": "Nc6",
               "why": "Develops with more pressure on d4.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "Bf4",
        "w": 5,
        "why": "The London System.",
        "n": {
         "m": "e6",
         "why": "Opens the f8 bishop.",
         "r": [
          {
           "m": "e3",
           "w": 60,
           "why": "White builds the London.",
           "n": {
            "m": "c5",
            "why": "Hit d4 from the side.",
            "r": [
             {
              "m": "c3",
              "w": 100,
              "why": "White holds d4.",
              "n": {
               "m": "Nc6",
               "why": "Develops with more pressure on d4.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "Nf3",
           "w": 40,
           "why": "White develops.",
           "n": {
            "m": "c5",
            "why": "Hit d4 from the side.",
            "r": [
             {
              "m": "e3",
              "w": 100,
              "why": "White builds the London.",
              "n": {
               "m": "Nc6",
               "why": "Develops with more pressure on d4.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "Bg5",
        "w": 5,
        "why": "The Trompowsky.",
        "n": {
         "m": "e6",
         "why": "Opens the f8 bishop. If White takes on f6, your queen recaptures.",
         "r": [
          {
           "m": "e4",
           "w": 70,
           "why": "White takes the center.",
           "n": {
            "m": "h6",
            "why": "Ask the bishop.",
            "r": [
             {
              "m": "Bxf6",
              "w": 100,
              "why": "White trades.",
              "n": {
               "m": "Qxf6",
               "why": "Recapture. You have the bishop pair.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "Nf3",
           "w": 30,
           "why": "White develops.",
           "n": {
            "m": "h6",
            "why": "Ask the bishop.",
            "r": [
             {
              "m": "Bh4",
              "w": 50,
              "why": "White keeps the pin.",
              "n": {
               "m": "c5",
               "why": "Hit d4.",
               "r": []
              }
             },
             {
              "m": "Bxf6",
              "w": 50,
              "why": "White trades.",
              "n": {
               "m": "Qxf6",
               "why": "Recapture. You have the bishop pair.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       }
      ]
     }
    }
   ]
  }
 },
 {
  "id": "semislav",
  "name": "Semi-Slav Defense",
  "side": "b",
  "group": "Black vs 1.d4",
  "intro": "You hold d5 with both ...c6 and ...e6, a very solid triangle of pawns. Later you can take on c4 and expand with ...b5 (the Meran), or meet Bg5 with ...h6. Covers e3 and Bg5 main lines, the Exchange, the Marshall Gambit and non-c4 starts.",
  "root": {
   "r": [
    {
     "m": "d4",
     "w": 100,
     "why": "White opens with the queen's pawn.",
     "n": {
      "m": "d5",
      "why": "You take an equal share of the center.",
      "r": [
       {
        "m": "c4",
        "w": 75,
        "why": "The Queen's Gambit.",
        "n": {
         "m": "c6",
         "why": "Hold d5 with the c-pawn first.",
         "r": [
          {
           "m": "Nf3",
           "w": 50,
           "why": "White develops.",
           "n": {
            "m": "Nf6",
            "why": "Develops.",
            "r": [
             {
              "m": "Nc3",
              "w": 60,
              "why": "White adds pressure on d5.",
              "n": {
               "m": "e6",
               "why": "The Semi-Slav: d5 is rock solid.",
               "r": [
                {
                 "m": "e3",
                 "w": 50,
                 "why": "The main line.",
                 "n": {
                  "m": "Nbd7",
                  "why": "Develops and prepares ...dxc4 and ...b5.",
                  "r": [
                   {
                    "m": "Bd3",
                    "w": 70,
                    "why": "White develops.",
                    "n": {
                     "m": "dxc4",
                     "why": "The Meran: take now that White's bishop has moved.",
                     "r": [
                      {
                       "m": "Bxc4",
                       "w": 100,
                       "why": "White recaptures.",
                       "n": {
                        "m": "b5",
                        "why": "Gain space with tempo.",
                        "r": [
                         {
                          "m": "Bd3",
                          "w": 100,
                          "why": "The bishop retreats.",
                          "n": {
                           "m": "Bb7",
                           "why": "Develops on the long diagonal. ...a6 and ...c5 come next.",
                           "r": [
                            {
                             "m": "O-O",
                             "w": 100,
                             "why": "White castles.",
                             "n": {
                              "m": "a6",
                              "why": "Prepares ...c5.",
                              "r": []
                             }
                            }
                           ]
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   },
                   {
                    "m": "Qc2",
                    "w": 30,
                    "why": "White prepares e4.",
                    "n": {
                     "m": "Bd6",
                     "why": "Develops and eyes e5.",
                     "r": [
                      {
                       "m": "Bd3",
                       "w": 60,
                       "why": "White develops.",
                       "n": {
                        "m": "O-O",
                        "why": "Castle.",
                        "r": [
                         {
                          "m": "O-O",
                          "w": 100,
                          "why": "White castles.",
                          "n": {
                           "m": "dxc4",
                           "why": "Take now that White's bishop has moved.",
                           "r": [
                            {
                             "m": "Bxc4",
                             "w": 100,
                             "why": "White recaptures.",
                             "n": {
                              "m": "b5",
                              "why": "Gain space with tempo.",
                              "r": []
                             }
                            }
                           ]
                          }
                         }
                        ]
                       }
                      },
                      {
                       "m": "Be2",
                       "w": 40,
                       "why": "White develops.",
                       "n": {
                        "m": "O-O",
                        "why": "Castle.",
                        "r": [
                         {
                          "m": "O-O",
                          "w": 100,
                          "why": "White castles.",
                          "n": {
                           "m": "dxc4",
                           "why": "Take, then ...b5 and ...Bb7.",
                           "r": []
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "Bg5",
                 "w": 35,
                 "why": "White pins the f6 knight.",
                 "n": {
                  "m": "h6",
                  "why": "Ask the bishop at once.",
                  "r": [
                   {
                    "m": "Bxf6",
                    "w": 60,
                    "why": "White trades.",
                    "n": {
                     "m": "Qxf6",
                     "why": "Recapture. You have the bishop pair.",
                     "r": [
                      {
                       "m": "e3",
                       "w": 100,
                       "why": "White develops.",
                       "n": {
                        "m": "Nd7",
                        "why": "Develops.",
                        "r": [
                         {
                          "m": "Bd3",
                          "w": 100,
                          "why": "White develops.",
                          "n": {
                           "m": "dxc4",
                           "why": "Take.",
                           "r": [
                            {
                             "m": "Bxc4",
                             "w": 100,
                             "why": "White recaptures.",
                             "n": {
                              "m": "g6",
                              "why": "Prepares ...Bg7 and castling.",
                              "r": []
                             }
                            }
                           ]
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   },
                   {
                    "m": "Bh4",
                    "w": 40,
                    "why": "White keeps the pin.",
                    "n": {
                     "m": "dxc4",
                     "why": "Take the pawn.",
                     "r": [
                      {
                       "m": "e4",
                       "w": 100,
                       "why": "White builds the center.",
                       "n": {
                        "m": "g5",
                        "why": "Break the pin.",
                        "r": [
                         {
                          "m": "Bg3",
                          "w": 100,
                          "why": "The bishop retreats.",
                          "n": {
                           "m": "b5",
                           "why": "Holds the extra pawn.",
                           "r": [
                            {
                             "m": "Be2",
                             "w": 100,
                             "why": "White develops.",
                             "n": {
                              "m": "Bb7",
                              "why": "Develops.",
                              "r": []
                             }
                            }
                           ]
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "cxd5",
                 "w": 10,
                 "why": "White trades pawns.",
                 "n": {
                  "m": "exd5",
                  "why": "Recapture. Your c8 bishop is free.",
                  "r": [
                   {
                    "m": "Bg5",
                    "w": 100,
                    "why": "White pins the f6 knight.",
                    "n": {
                     "m": "Be7",
                     "why": "Breaks the pin.",
                     "r": [
                      {
                       "m": "e3",
                       "w": 100,
                       "why": "White develops.",
                       "n": {
                        "m": "Bf5",
                        "why": "Develops outside the pawn chain.",
                        "r": [
                         {
                          "m": "Bd3",
                          "w": 100,
                          "why": "White offers a bishop trade.",
                          "n": {
                           "m": "Bxd3",
                           "why": "Trade. Your position is free and equal.",
                           "r": []
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "e3",
              "w": 25,
              "why": "A quiet setup.",
              "n": {
               "m": "e6",
               "why": "Solid: d5 is well protected.",
               "r": [
                {
                 "m": "Nc3",
                 "w": 60,
                 "why": "White develops.",
                 "n": {
                  "m": "Nbd7",
                  "why": "Develops.",
                  "r": [
                   {
                    "m": "Bd3",
                    "w": 100,
                    "why": "White develops.",
                    "n": {
                     "m": "dxc4",
                     "why": "Take now that White's bishop has moved.",
                     "r": [
                      {
                       "m": "Bxc4",
                       "w": 100,
                       "why": "White recaptures.",
                       "n": {
                        "m": "b5",
                        "why": "Gain space with tempo.",
                        "r": []
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "Bd3",
                 "w": 25,
                 "why": "White develops.",
                 "n": {
                  "m": "dxc4",
                  "why": "Take.",
                  "r": [
                   {
                    "m": "Bxc4",
                    "w": 100,
                    "why": "White recaptures.",
                    "n": {
                     "m": "c5",
                     "why": "Hit d4.",
                     "r": []
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "Nbd2",
                 "w": 15,
                 "why": "White develops.",
                 "n": {
                  "m": "Nbd7",
                  "why": "Develops.",
                  "r": [
                   {
                    "m": "Bd3",
                    "w": 100,
                    "why": "White develops.",
                    "n": {
                     "m": "c5",
                     "why": "Hit d4.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "cxd5",
              "w": 10,
              "why": "The Exchange Slav.",
              "n": {
               "m": "cxd5",
               "why": "Recapture.",
               "r": [
                {
                 "m": "Nc3",
                 "w": 60,
                 "why": "White develops.",
                 "n": {
                  "m": "Nc6",
                  "why": "Develops.",
                  "r": [
                   {
                    "m": "Bf4",
                    "w": 100,
                    "why": "White develops.",
                    "n": {
                     "m": "Bf5",
                     "why": "Develops.",
                     "r": [
                      {
                       "m": "e3",
                       "w": 100,
                       "why": "White opens the f1 bishop.",
                       "n": {
                        "m": "e6",
                        "why": "Opens the f8 bishop. The position is equal.",
                        "r": []
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "Bf4",
                 "w": 40,
                 "why": "White develops.",
                 "n": {
                  "m": "Nc6",
                  "why": "Develops.",
                  "r": [
                   {
                    "m": "e3",
                    "w": 100,
                    "why": "White opens the f1 bishop.",
                    "n": {
                     "m": "Bf5",
                     "why": "Develops.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "Qc2",
              "w": 5,
              "why": "White protects c4.",
              "n": {
               "m": "dxc4",
               "why": "Take anyway.",
               "r": [
                {
                 "m": "Qxc4",
                 "w": 100,
                 "why": "White recaptures.",
                 "n": {
                  "m": "Bf5",
                  "why": "Develops with tempo on the queen's diagonal.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "Nc3",
           "w": 30,
           "why": "White develops.",
           "n": {
            "m": "e6",
            "why": "Hold d5 with both pawns.",
            "r": [
             {
              "m": "e3",
              "w": 50,
              "why": "White plays solidly.",
              "n": {
               "m": "Nf6",
               "why": "Develops.",
               "r": [
                {
                 "m": "Nf3",
                 "w": 100,
                 "why": "White develops.",
                 "n": {
                  "m": "Nbd7",
                  "why": "Back to the main line.",
                  "r": []
                 }
                }
               ]
              }
             },
             {
              "m": "Nf3",
              "w": 35,
              "why": "White develops.",
              "n": {
               "m": "Nf6",
               "why": "Develops. Back to the main lines.",
               "r": []
              }
             },
             {
              "m": "e4",
              "w": 15,
              "why": "The Marshall Gambit.",
              "n": {
               "m": "dxe4",
               "why": "Take.",
               "r": [
                {
                 "m": "Nxe4",
                 "w": 100,
                 "why": "White recaptures.",
                 "n": {
                  "m": "Bb4+",
                  "why": "Check, to grab d4 next.",
                  "r": [
                   {
                    "m": "Bd2",
                    "w": 100,
                    "why": "White offers a pawn.",
                    "n": {
                     "m": "Qxd4",
                     "why": "Take the pawn.",
                     "r": [
                      {
                       "m": "Bxb4",
                       "w": 100,
                       "why": "White takes the bishop.",
                       "n": {
                        "m": "Qxe4+",
                        "why": "Take back with check.",
                        "r": [
                         {
                          "m": "Be2",
                          "w": 100,
                          "why": "White blocks.",
                          "n": {
                           "m": "Na6",
                           "why": "Develops and hits b4.",
                           "r": []
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "cxd5",
           "w": 10,
           "why": "The Exchange Slav.",
           "n": {
            "m": "cxd5",
            "why": "Recapture.",
            "r": [
             {
              "m": "Nc3",
              "w": 60,
              "why": "White develops.",
              "n": {
               "m": "Nf6",
               "why": "Develops.",
               "r": [
                {
                 "m": "Bf4",
                 "w": 60,
                 "why": "White develops.",
                 "n": {
                  "m": "Nc6",
                  "why": "Develops.",
                  "r": [
                   {
                    "m": "e3",
                    "w": 100,
                    "why": "White opens the f1 bishop.",
                    "n": {
                     "m": "Bf5",
                     "why": "Develops.",
                     "r": []
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "Nf3",
                 "w": 40,
                 "why": "White develops.",
                 "n": {
                  "m": "Nc6",
                  "why": "Develops.",
                  "r": []
                 }
                }
               ]
              }
             },
             {
              "m": "Bf4",
              "w": 40,
              "why": "White develops.",
              "n": {
               "m": "Nc6",
               "why": "Develops.",
               "r": [
                {
                 "m": "e3",
                 "w": 100,
                 "why": "White opens the f1 bishop.",
                 "n": {
                  "m": "Nf6",
                  "why": "Develops.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "e3",
           "w": 10,
           "why": "A quiet setup.",
           "n": {
            "m": "Nf6",
            "why": "Develops.",
            "r": [
             {
              "m": "Nc3",
              "w": 60,
              "why": "White develops.",
              "n": {
               "m": "e6",
               "why": "Hold d5 with both pawns.",
               "r": [
                {
                 "m": "Nf3",
                 "w": 100,
                 "why": "White develops.",
                 "n": {
                  "m": "Nbd7",
                  "why": "Back to the main line.",
                  "r": []
                 }
                }
               ]
              }
             },
             {
              "m": "Nf3",
              "w": 40,
              "why": "White develops.",
              "n": {
               "m": "e6",
               "why": "Hold d5 with both pawns.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "Nf3",
        "w": 15,
        "why": "White develops first.",
        "n": {
         "m": "Nf6",
         "why": "Develops.",
         "r": [
          {
           "m": "c4",
           "w": 40,
           "why": "White plays the Queen's Gambit after all.",
           "n": {
            "m": "c6",
            "why": "Hold d5 with the c-pawn first.",
            "r": [
             {
              "m": "Nc3",
              "w": 60,
              "why": "White develops.",
              "n": {
               "m": "e6",
               "why": "The Semi-Slav.",
               "r": []
              }
             },
             {
              "m": "e3",
              "w": 40,
              "why": "A quiet setup.",
              "n": {
               "m": "e6",
               "why": "Solid: d5 is well protected.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "Bf4",
           "w": 30,
           "why": "The London System.",
           "n": {
            "m": "c5",
            "why": "Hit d4 from the side.",
            "r": [
             {
              "m": "e3",
              "w": 100,
              "why": "White builds the London.",
              "n": {
               "m": "Nc6",
               "why": "Develops with more pressure on d4.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "g3",
           "w": 20,
           "why": "White fianchettoes.",
           "n": {
            "m": "c6",
            "why": "Keeps the long diagonal closed.",
            "r": [
             {
              "m": "Bg2",
              "w": 100,
              "why": "White's bishop takes the long diagonal.",
              "n": {
               "m": "Bf5",
               "why": "Develops.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "e3",
           "w": 10,
           "why": "A quiet setup.",
           "n": {
            "m": "Bf5",
            "why": "Develops before ...e6.",
            "r": [
             {
              "m": "c4",
              "w": 100,
              "why": "White plays c4.",
              "n": {
               "m": "c6",
               "why": "The Slav setup.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "Bf4",
        "w": 10,
        "why": "The London System.",
        "n": {
         "m": "Nf6",
         "why": "Develops.",
         "r": [
          {
           "m": "e3",
           "w": 60,
           "why": "White builds the London.",
           "n": {
            "m": "c5",
            "why": "Hit d4 from the side.",
            "r": [
             {
              "m": "c3",
              "w": 60,
              "why": "White holds d4.",
              "n": {
               "m": "Nc6",
               "why": "Develops with more pressure on d4.",
               "r": []
              }
             },
             {
              "m": "Nf3",
              "w": 40,
              "why": "White develops.",
              "n": {
               "m": "Nc6",
               "why": "Develops with more pressure on d4.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "Nf3",
           "w": 40,
           "why": "White develops.",
           "n": {
            "m": "c5",
            "why": "Hit d4 from the side.",
            "r": [
             {
              "m": "e3",
              "w": 100,
              "why": "White builds the London.",
              "n": {
               "m": "Nc6",
               "why": "Develops with more pressure on d4.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "Bg5",
        "w": 3,
        "why": "White pins nothing yet but eyes e7.",
        "n": {
         "m": "h6",
         "why": "Ask the bishop at once.",
         "r": [
          {
           "m": "Bh4",
           "w": 100,
           "why": "The bishop keeps its diagonal.",
           "n": {
            "m": "c6",
            "why": "Gives your queen b6 and keeps d5 solid.",
            "r": []
           }
          }
         ]
        }
       },
       {
        "m": "e3",
        "w": 2,
        "why": "A quiet start.",
        "n": {
         "m": "Nf6",
         "why": "Develops.",
         "r": [
          {
           "m": "Nf3",
           "w": 100,
           "why": "White develops.",
           "n": {
            "m": "Bf5",
            "why": "Develops outside the pawn chain before ...e6.",
            "r": []
           }
          }
         ]
        }
       }
      ]
     }
    }
   ]
  }
 },
 {
  "id": "slav",
  "name": "Slav Defense",
  "side": "b",
  "group": "Black vs 1.d4",
  "intro": "You hold d5 with ...c6, which keeps your light-squared bishop free to come out to f5 before you play ...e6. Very solid and logical. Covers the main line with ...dxc4 and ...Bf5, the Exchange, the quiet e3 lines, and the London and other non-c4 starts.",
  "root": {
   "r": [
    {
     "m": "d4",
     "w": 100,
     "why": "White opens with the queen's pawn.",
     "n": {
      "m": "d5",
      "why": "You take an equal share of the center.",
      "r": [
       {
        "m": "c4",
        "w": 75,
        "why": "The Queen's Gambit.",
        "n": {
         "m": "c6",
         "why": "The Slav: you hold d5 and keep the c8 bishop free.",
         "r": [
          {
           "m": "Nf3",
           "w": 50,
           "why": "White develops.",
           "n": {
            "m": "Nf6",
            "why": "Develops.",
            "r": [
             {
              "m": "Nc3",
              "w": 60,
              "why": "White adds pressure on d5.",
              "n": {
               "m": "dxc4",
               "why": "Take the pawn, so your bishop can come to f5 with tempo later.",
               "r": [
                {
                 "m": "a4",
                 "w": 70,
                 "why": "White stops ...b5.",
                 "n": {
                  "m": "Bf5",
                  "why": "Develops before closing the bishop in with ...e6.",
                  "r": [
                   {
                    "m": "e3",
                    "w": 60,
                    "why": "White prepares Bxc4.",
                    "n": {
                     "m": "e6",
                     "why": "Opens the f8 bishop.",
                     "r": [
                      {
                       "m": "Bxc4",
                       "w": 100,
                       "why": "White wins back the pawn.",
                       "n": {
                        "m": "Bb4",
                        "why": "Pins the knight and stops e4.",
                        "r": [
                         {
                          "m": "O-O",
                          "w": 100,
                          "why": "White castles.",
                          "n": {
                           "m": "O-O",
                           "why": "Castle.",
                           "r": [
                            {
                             "m": "Qe2",
                             "w": 100,
                             "why": "White prepares e4.",
                             "n": {
                              "m": "Nbd7",
                              "why": "Develops. ...Bg6 and ...e5 can come later.",
                              "r": []
                             }
                            }
                           ]
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   },
                   {
                    "m": "Ne5",
                    "w": 40,
                    "why": "White goes after c4 with the knight.",
                    "n": {
                     "m": "Nbd7",
                     "why": "Challenge the e5 knight.",
                     "r": [
                      {
                       "m": "Nxc4",
                       "w": 100,
                       "why": "White wins back the pawn.",
                       "n": {
                        "m": "Qc7",
                        "why": "Prepares ...e5.",
                        "r": [
                         {
                          "m": "g3",
                          "w": 100,
                          "why": "White fianchettoes.",
                          "n": {
                           "m": "e5",
                           "why": "Take the center.",
                           "r": []
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "e3",
                 "w": 20,
                 "why": "White plays calmly.",
                 "n": {
                  "m": "b5",
                  "why": "Holds on to the extra pawn.",
                  "r": [
                   {
                    "m": "a4",
                    "w": 100,
                    "why": "White hits your chain.",
                    "n": {
                     "m": "b4",
                     "why": "Push past.",
                     "r": [
                      {
                       "m": "Na2",
                       "w": 100,
                       "why": "The knight hits b4.",
                       "n": {
                        "m": "e6",
                        "why": "Opens the f8 bishop.",
                        "r": []
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "e4",
                 "w": 10,
                 "why": "The Geller Gambit.",
                 "n": {
                  "m": "b5",
                  "why": "Holds the pawn.",
                  "r": [
                   {
                    "m": "e5",
                    "w": 100,
                    "why": "White kicks your knight.",
                    "n": {
                     "m": "Nd5",
                     "why": "The knight finds a central square.",
                     "r": [
                      {
                       "m": "a4",
                       "w": 100,
                       "why": "White hits your chain.",
                       "n": {
                        "m": "e6",
                        "why": "Supports the knight and opens the f8 bishop.",
                        "r": []
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "e3",
              "w": 25,
              "why": "A quiet setup.",
              "n": {
               "m": "Bf5",
               "why": "Develops before ...e6.",
               "r": [
                {
                 "m": "Nc3",
                 "w": 60,
                 "why": "White develops.",
                 "n": {
                  "m": "e6",
                  "why": "Opens the f8 bishop.",
                  "r": [
                   {
                    "m": "Nh4",
                    "w": 60,
                    "why": "White goes after your bishop.",
                    "n": {
                     "m": "Bg4",
                     "why": "The bishop steps away with tempo on the queen.",
                     "r": [
                      {
                       "m": "Qb3",
                       "w": 100,
                       "why": "White hits b7.",
                       "n": {
                        "m": "Qb6",
                        "why": "Guards b7 and offers a trade.",
                        "r": []
                       }
                      }
                     ]
                    }
                   },
                   {
                    "m": "Bd3",
                    "w": 40,
                    "why": "White offers a bishop trade.",
                    "n": {
                     "m": "Bxd3",
                     "why": "Trade.",
                     "r": [
                      {
                       "m": "Qxd3",
                       "w": 100,
                       "why": "White recaptures.",
                       "n": {
                        "m": "Nbd7",
                        "why": "Develops.",
                        "r": []
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "cxd5",
                 "w": 20,
                 "why": "White trades pawns.",
                 "n": {
                  "m": "cxd5",
                  "why": "Recapture.",
                  "r": [
                   {
                    "m": "Nc3",
                    "w": 60,
                    "why": "White develops.",
                    "n": {
                     "m": "e6",
                     "why": "Opens the f8 bishop.",
                     "r": []
                    }
                   },
                   {
                    "m": "Qb3",
                    "w": 40,
                    "why": "White hits b7.",
                    "n": {
                     "m": "Qb6",
                     "why": "Guards b7 and offers a trade.",
                     "r": []
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "Qb3",
                 "w": 20,
                 "why": "White hits b7.",
                 "n": {
                  "m": "Qb6",
                  "why": "Guards b7 and offers a trade.",
                  "r": [
                   {
                    "m": "Nc3",
                    "w": 100,
                    "why": "White develops.",
                    "n": {
                     "m": "e6",
                     "why": "Opens the f8 bishop.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "cxd5",
              "w": 10,
              "why": "The Exchange Slav.",
              "n": {
               "m": "cxd5",
               "why": "Recapture.",
               "r": [
                {
                 "m": "Nc3",
                 "w": 60,
                 "why": "White develops.",
                 "n": {
                  "m": "Nc6",
                  "why": "Develops.",
                  "r": [
                   {
                    "m": "Bf4",
                    "w": 100,
                    "why": "White develops.",
                    "n": {
                     "m": "Bf5",
                     "why": "Develops.",
                     "r": [
                      {
                       "m": "e3",
                       "w": 100,
                       "why": "White opens the f1 bishop.",
                       "n": {
                        "m": "e6",
                        "why": "Opens the f8 bishop. The position is equal.",
                        "r": []
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "Bf4",
                 "w": 40,
                 "why": "White develops.",
                 "n": {
                  "m": "Nc6",
                  "why": "Develops.",
                  "r": [
                   {
                    "m": "e3",
                    "w": 100,
                    "why": "White opens the f1 bishop.",
                    "n": {
                     "m": "Bf5",
                     "why": "Develops.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "Qc2",
              "w": 5,
              "why": "White protects c4.",
              "n": {
               "m": "dxc4",
               "why": "Take anyway.",
               "r": [
                {
                 "m": "Qxc4",
                 "w": 100,
                 "why": "White recaptures.",
                 "n": {
                  "m": "Bf5",
                  "why": "Develops with tempo on the queen's diagonal.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "Nc3",
           "w": 30,
           "why": "White develops.",
           "n": {
            "m": "Nf6",
            "why": "Develops.",
            "r": [
             {
              "m": "e3",
              "w": 50,
              "why": "White plays solidly.",
              "n": {
               "m": "a6",
               "why": "The Chebanenko: prepares ...b5.",
               "r": [
                {
                 "m": "Nf3",
                 "w": 50,
                 "why": "White develops.",
                 "n": {
                  "m": "b5",
                  "why": "Takes queenside space.",
                  "r": []
                 }
                },
                {
                 "m": "Qc2",
                 "w": 50,
                 "why": "White guards c4.",
                 "n": {
                  "m": "e6",
                  "why": "Opens the f8 bishop.",
                  "r": []
                 }
                }
               ]
              }
             },
             {
              "m": "Nf3",
              "w": 35,
              "why": "White develops.",
              "n": {
               "m": "dxc4",
               "why": "Take the pawn.",
               "r": [
                {
                 "m": "a4",
                 "w": 100,
                 "why": "White stops ...b5.",
                 "n": {
                  "m": "Bf5",
                  "why": "Develops before ...e6.",
                  "r": []
                 }
                }
               ]
              }
             },
             {
              "m": "cxd5",
              "w": 15,
              "why": "White trades pawns.",
              "n": {
               "m": "cxd5",
               "why": "Recapture.",
               "r": [
                {
                 "m": "Bf4",
                 "w": 100,
                 "why": "White develops.",
                 "n": {
                  "m": "Nc6",
                  "why": "Develops.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "cxd5",
           "w": 10,
           "why": "The Exchange Slav.",
           "n": {
            "m": "cxd5",
            "why": "Recapture.",
            "r": [
             {
              "m": "Nc3",
              "w": 60,
              "why": "White develops.",
              "n": {
               "m": "Nf6",
               "why": "Develops.",
               "r": [
                {
                 "m": "Bf4",
                 "w": 60,
                 "why": "White develops.",
                 "n": {
                  "m": "Nc6",
                  "why": "Develops.",
                  "r": [
                   {
                    "m": "e3",
                    "w": 100,
                    "why": "White opens the f1 bishop.",
                    "n": {
                     "m": "Bf5",
                     "why": "Develops.",
                     "r": []
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "Nf3",
                 "w": 40,
                 "why": "White develops.",
                 "n": {
                  "m": "Nc6",
                  "why": "Develops.",
                  "r": []
                 }
                }
               ]
              }
             },
             {
              "m": "Bf4",
              "w": 40,
              "why": "White develops.",
              "n": {
               "m": "Nc6",
               "why": "Develops.",
               "r": [
                {
                 "m": "e3",
                 "w": 100,
                 "why": "White opens the f1 bishop.",
                 "n": {
                  "m": "Nf6",
                  "why": "Develops.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "e3",
           "w": 10,
           "why": "A quiet setup.",
           "n": {
            "m": "Bf5",
            "why": "Develops before ...e6.",
            "r": [
             {
              "m": "Nc3",
              "w": 60,
              "why": "White develops.",
              "n": {
               "m": "e6",
               "why": "Opens the f8 bishop.",
               "r": []
              }
             },
             {
              "m": "cxd5",
              "w": 40,
              "why": "White trades pawns.",
              "n": {
               "m": "cxd5",
               "why": "Recapture.",
               "r": [
                {
                 "m": "Nc3",
                 "w": 100,
                 "why": "White develops.",
                 "n": {
                  "m": "e6",
                  "why": "Opens the f8 bishop.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "Nf3",
        "w": 15,
        "why": "White develops first.",
        "n": {
         "m": "Nf6",
         "why": "Develops.",
         "r": [
          {
           "m": "c4",
           "w": 40,
           "why": "White plays the Queen's Gambit after all.",
           "n": {
            "m": "c6",
            "why": "The Slav setup.",
            "r": [
             {
              "m": "Nc3",
              "w": 60,
              "why": "White develops.",
              "n": {
               "m": "dxc4",
               "why": "Take the pawn.",
               "r": []
              }
             },
             {
              "m": "e3",
              "w": 40,
              "why": "A quiet setup.",
              "n": {
               "m": "Bf5",
               "why": "Develops before ...e6.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "Bf4",
           "w": 30,
           "why": "The London System.",
           "n": {
            "m": "c5",
            "why": "Hit d4 from the side.",
            "r": [
             {
              "m": "e3",
              "w": 100,
              "why": "White builds the London.",
              "n": {
               "m": "Nc6",
               "why": "Develops with more pressure on d4.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "g3",
           "w": 20,
           "why": "White fianchettoes.",
           "n": {
            "m": "c6",
            "why": "Keeps the long diagonal closed.",
            "r": [
             {
              "m": "Bg2",
              "w": 100,
              "why": "White's bishop takes the long diagonal.",
              "n": {
               "m": "Bf5",
               "why": "Develops.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "e3",
           "w": 10,
           "why": "A quiet setup.",
           "n": {
            "m": "Bf5",
            "why": "Develops before ...e6.",
            "r": [
             {
              "m": "c4",
              "w": 100,
              "why": "White plays c4.",
              "n": {
               "m": "c6",
               "why": "The Slav setup.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "Bf4",
        "w": 10,
        "why": "The London System.",
        "n": {
         "m": "Nf6",
         "why": "Develops.",
         "r": [
          {
           "m": "e3",
           "w": 60,
           "why": "White builds the London.",
           "n": {
            "m": "c5",
            "why": "Hit d4 from the side.",
            "r": [
             {
              "m": "c3",
              "w": 60,
              "why": "White holds d4.",
              "n": {
               "m": "Nc6",
               "why": "Develops with more pressure on d4.",
               "r": []
              }
             },
             {
              "m": "Nf3",
              "w": 40,
              "why": "White develops.",
              "n": {
               "m": "Nc6",
               "why": "Develops with more pressure on d4.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "Nf3",
           "w": 40,
           "why": "White develops.",
           "n": {
            "m": "c5",
            "why": "Hit d4 from the side.",
            "r": [
             {
              "m": "e3",
              "w": 100,
              "why": "White builds the London.",
              "n": {
               "m": "Nc6",
               "why": "Develops with more pressure on d4.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "Bg5",
        "w": 3,
        "why": "White pins nothing yet but eyes e7.",
        "n": {
         "m": "h6",
         "why": "Ask the bishop at once.",
         "r": [
          {
           "m": "Bh4",
           "w": 100,
           "why": "The bishop keeps its diagonal.",
           "n": {
            "m": "c6",
            "why": "Gives your queen b6 and keeps d5 solid.",
            "r": []
           }
          }
         ]
        }
       },
       {
        "m": "e3",
        "w": 2,
        "why": "A quiet start.",
        "n": {
         "m": "Nf6",
         "why": "Develops.",
         "r": [
          {
           "m": "Nf3",
           "w": 100,
           "why": "White develops.",
           "n": {
            "m": "Bf5",
            "why": "Develops outside the pawn chain before ...e6.",
            "r": []
           }
          }
         ]
        }
       }
      ]
     }
    }
   ]
  }
 },
 {
  "id": "revsicilian",
  "name": "Reversed Sicilian (1.c4 e5)",
  "side": "b",
  "group": "Black vs 1.c4",
  "intro": "Against the English you take the center with 1...e5, so you get a Sicilian with colors reversed. Your plan is simple: ...Nf6, ...Nc6, ...d5 and quick development. Covers 2.Nc3 and 2.g3 setups.",
  "root": {
   "r": [
    {
     "m": "c4",
     "w": 100,
     "why": "The English Opening.",
     "n": {
      "m": "e5",
      "why": "Take the center. White's c4 is like a Sicilian ...c5 with colors reversed.",
      "r": [
       {
        "m": "Nc3",
        "w": 60,
        "why": "White develops and controls d5.",
        "n": {
         "m": "Nf6",
         "why": "Develops.",
         "r": [
          {
           "m": "Nf3",
           "w": 45,
           "why": "The Four Knights.",
           "n": {
            "m": "Nc6",
            "why": "Develops and guards e5.",
            "r": [
             {
              "m": "g3",
              "w": 50,
              "why": "White fianchettoes.",
              "n": {
               "m": "d5",
               "why": "Take the center while White's bishop is still at home.",
               "r": [
                {
                 "m": "cxd5",
                 "w": 100,
                 "why": "White takes.",
                 "n": {
                  "m": "Nxd5",
                  "why": "Recapture.",
                  "r": [
                   {
                    "m": "Bg2",
                    "w": 100,
                    "why": "White hits your d5 knight.",
                    "n": {
                     "m": "Nb6",
                     "why": "The knight steps back but keeps an eye on c4 and d5.",
                     "r": [
                      {
                       "m": "O-O",
                       "w": 100,
                       "why": "White castles.",
                       "n": {
                        "m": "Be7",
                        "why": "Develops and gets ready to castle.",
                        "r": [
                         {
                          "m": "d3",
                          "w": 100,
                          "why": "White opens the c1 bishop.",
                          "n": {
                           "m": "O-O",
                           "why": "Castle.",
                           "r": []
                          }
                         }
                        ]
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "e3",
              "w": 25,
              "why": "White keeps it compact.",
              "n": {
               "m": "Bb4",
               "why": "Pins the c3 knight.",
               "r": [
                {
                 "m": "Qc2",
                 "w": 100,
                 "why": "White guards the knight.",
                 "n": {
                  "m": "O-O",
                  "why": "Castle.",
                  "r": []
                 }
                }
               ]
              }
             },
             {
              "m": "d4",
              "w": 15,
              "why": "White opens the center.",
              "n": {
               "m": "exd4",
               "why": "Take.",
               "r": [
                {
                 "m": "Nxd4",
                 "w": 100,
                 "why": "White recaptures.",
                 "n": {
                  "m": "Bb4",
                  "why": "Pins the knight and hits e4.",
                  "r": []
                 }
                }
               ]
              }
             },
             {
              "m": "a3",
              "w": 10,
              "why": "White stops ...Bb4.",
              "n": {
               "m": "g6",
               "why": "Fianchetto.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "g3",
           "w": 40,
           "why": "White fianchettoes.",
           "n": {
            "m": "d5",
            "why": "Take the center.",
            "r": [
             {
              "m": "cxd5",
              "w": 100,
              "why": "White takes.",
              "n": {
               "m": "Nxd5",
               "why": "Recapture.",
               "r": [
                {
                 "m": "Bg2",
                 "w": 100,
                 "why": "White hits your knight.",
                 "n": {
                  "m": "Nb6",
                  "why": "The knight steps back.",
                  "r": [
                   {
                    "m": "Nf3",
                    "w": 60,
                    "why": "White develops.",
                    "n": {
                     "m": "Nc6",
                     "why": "Develops and guards e5.",
                     "r": [
                      {
                       "m": "O-O",
                       "w": 100,
                       "why": "White castles.",
                       "n": {
                        "m": "Be7",
                        "why": "Develops and gets ready to castle.",
                        "r": []
                       }
                      }
                     ]
                    }
                   },
                   {
                    "m": "d3",
                    "w": 40,
                    "why": "White opens the c1 bishop.",
                    "n": {
                     "m": "Be7",
                     "why": "Develops.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "e4",
           "w": 15,
           "why": "White grabs e4 too.",
           "n": {
            "m": "Bc5",
            "why": "Develops and eyes f2.",
            "r": []
           }
          }
         ]
        }
       },
       {
        "m": "g3",
        "w": 30,
        "why": "White fianchettoes first.",
        "n": {
         "m": "Nf6",
         "why": "Develops.",
         "r": [
          {
           "m": "Bg2",
           "w": 100,
           "why": "White develops.",
           "n": {
            "m": "d5",
            "why": "Take the center.",
            "r": [
             {
              "m": "cxd5",
              "w": 100,
              "why": "White takes.",
              "n": {
               "m": "Nxd5",
               "why": "Recapture.",
               "r": [
                {
                 "m": "Nc3",
                 "w": 60,
                 "why": "White hits your knight.",
                 "n": {
                  "m": "Nb6",
                  "why": "The knight steps back.",
                  "r": [
                   {
                    "m": "Nf3",
                    "w": 100,
                    "why": "White develops.",
                    "n": {
                     "m": "Nc6",
                     "why": "Develops and guards e5.",
                     "r": []
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "Nf3",
                 "w": 40,
                 "why": "White hits e5.",
                 "n": {
                  "m": "Nc6",
                  "why": "Guards e5.",
                  "r": [
                   {
                    "m": "O-O",
                    "w": 100,
                    "why": "White castles.",
                    "n": {
                     "m": "Nb6",
                     "why": "The knight steps away from the g2 bishop's line.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "Nf3",
        "w": 5,
        "why": "White hits e5 at once.",
        "n": {
         "m": "e4",
         "why": "Kick the knight.",
         "r": [
          {
           "m": "Nd4",
           "w": 100,
           "why": "The knight finds a central square.",
           "n": {
            "m": "Nc6",
            "why": "Challenge it.",
            "r": []
           }
          }
         ]
        }
       },
       {
        "m": "e3",
        "w": 5,
        "why": "White keeps it quiet.",
        "n": {
         "m": "Nf6",
         "why": "Develops.",
         "r": []
        }
       }
      ]
     }
    }
   ]
  }
 },
 {
  "id": "modern",
  "name": "Modern Defense",
  "side": "b",
  "group": "Black vs everything",
  "intro": "You answer nearly everything with ...g6 and ...Bg7, let White build a center, then hit it with ...a6 and ...b5, ...c5 or ...e5. Works against 1.e4, 1.d4 and the flank openings, so it is a complete Black repertoire on its own.",
  "root": {
   "r": [
    {
     "m": "e4",
     "w": 50,
     "why": "White takes the center with the king's pawn.",
     "n": {
      "m": "g6",
      "why": "The Modern: you let White build a center, then attack it with pieces and pawns.",
      "r": [
       {
        "m": "d4",
        "w": 75,
        "why": "White builds a two-pawn center.",
        "n": {
         "m": "Bg7",
         "why": "The bishop goes to the long diagonal and pressures d4.",
         "r": [
          {
           "m": "Nc3",
           "w": 60,
           "why": "White adds another central defender.",
           "n": {
            "m": "d6",
            "why": "Controls e5 and prepares ...a6 and ...b5, or ...e5.",
            "r": [
             {
              "m": "Be3",
              "w": 35,
              "why": "White plans Qd2, f3 and castling long.",
              "n": {
               "m": "a6",
               "why": "The Modern plan: prepares ...b5 to gain queenside space and push the c3 knight away from e4.",
               "r": [
                {
                 "m": "Qd2",
                 "w": 70,
                 "why": "White heads for long castling.",
                 "n": {
                  "m": "b5",
                  "why": "Takes space and threatens ...b4 to kick the knight.",
                  "r": [
                   {
                    "m": "f3",
                    "w": 60,
                    "why": "Supports e4 and prepares a kingside pawn storm.",
                    "n": {
                     "m": "Nd7",
                     "why": "Keeps the f-pawn free and prepares ...Bb7 and ...c5 to hit the center.",
                     "r": [
                      {
                       "m": "h4",
                       "w": 50,
                       "why": "White starts the pawn storm.",
                       "n": {
                        "m": "h5",
                        "why": "Stops h4-h5 in its tracks, so White's storm stalls.",
                        "r": [
                         {
                          "m": "O-O-O",
                          "w": 100,
                          "why": "White castles long.",
                          "n": {
                           "m": "Bb7",
                           "why": "Hits e4 and lines up ...c5 or ...b4 against White's king.",
                           "r": []
                          }
                         }
                        ]
                       }
                      },
                      {
                       "m": "g4",
                       "w": 30,
                       "why": "White grabs kingside space.",
                       "n": {
                        "m": "Bb7",
                        "why": "Hits e4 and gets ready for ...c5.",
                        "r": []
                       }
                      },
                      {
                       "m": "Nh3",
                       "w": 20,
                       "why": "The knight heads for f2 to guard e4 and g4.",
                       "n": {
                        "m": "Bb7",
                        "why": "Hits e4 and gets ready for ...c5.",
                        "r": []
                       }
                      }
                     ]
                    }
                   },
                   {
                    "m": "Bd3",
                    "w": 40,
                    "why": "White develops and guards e4.",
                    "n": {
                     "m": "Nd7",
                     "why": "Develops and keeps ...c5 or ...e5 ready.",
                     "r": [
                      {
                       "m": "Nf3",
                       "w": 100,
                       "why": "White develops.",
                       "n": {
                        "m": "Bb7",
                        "why": "Pressure on e4. Next, ...c5 or ...e5 hits the center.",
                        "r": []
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "Nf3",
                 "w": 30,
                 "why": "White develops quietly.",
                 "n": {
                  "m": "b5",
                  "why": "Takes space and threatens ...b4.",
                  "r": [
                   {
                    "m": "Bd3",
                    "w": 100,
                    "why": "White guards e4.",
                    "n": {
                     "m": "Bb7",
                     "why": "Hits e4. ...Nd7 and ...c5 come next.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "Nf3",
              "w": 35,
              "why": "Classical development.",
              "n": {
               "m": "a6",
               "why": "Again ...a6 and ...b5: queenside expansion is your main plan.",
               "r": [
                {
                 "m": "Be2",
                 "w": 60,
                 "why": "White prepares to castle.",
                 "n": {
                  "m": "b5",
                  "why": "Gains space. The bishop comes to b7 next to hit e4.",
                  "r": [
                   {
                    "m": "O-O",
                    "w": 100,
                    "why": "White castles.",
                    "n": {
                     "m": "Bb7",
                     "why": "Puts pressure on e4. Later ...Nd7 with ...c5 or ...e6 breaks the center.",
                     "r": [
                      {
                       "m": "Re1",
                       "w": 50,
                       "why": "White adds a defender to e4.",
                       "n": {
                        "m": "Nd7",
                        "why": "Develops and keeps ...c5 or ...e5 ready.",
                        "r": []
                       }
                      },
                      {
                       "m": "a4",
                       "w": 50,
                       "why": "White hits your b5 pawn at once.",
                       "n": {
                        "m": "b4",
                        "why": "Pushes the knight away from c3 and keeps the queenside closed.",
                        "r": []
                       }
                      }
                     ]
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "a4",
                 "w": 25,
                 "why": "White stops ...b5 for good.",
                 "n": {
                  "m": "Nf6",
                  "why": "With ...b5 ruled out, develop normally: ...Nf6 and castling.",
                  "r": [
                   {
                    "m": "Be2",
                    "w": 100,
                    "why": "White prepares to castle.",
                    "n": {
                     "m": "O-O",
                     "why": "Castle. ...Nc6 or ...c6 with ...e5 comes next.",
                     "r": []
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "Bc4",
                 "w": 15,
                 "why": "The bishop aims at f7.",
                 "n": {
                  "m": "e6",
                  "why": "Blunts the bishop, so ...b5 can follow with tempo.",
                  "r": []
                 }
                }
               ]
              }
             },
             {
              "m": "f4",
              "w": 30,
              "why": "The aggressive Austrian setup.",
              "n": {
               "m": "Nf6",
               "why": "Develops and hits e4. Fighting a big pawn center takes pieces.",
               "r": [
                {
                 "m": "Nf3",
                 "w": 100,
                 "why": "Supports a later e5 push.",
                 "n": {
                  "m": "O-O",
                  "why": "Castle before the center opens.",
                  "r": [
                   {
                    "m": "Bd3",
                    "w": 60,
                    "why": "White develops and protects e4.",
                    "n": {
                     "m": "Na6",
                     "why": "Heads for b4 or c5 and prepares ...c5. A sound answer to this setup.",
                     "r": [
                      {
                       "m": "O-O",
                       "w": 100,
                       "why": "White castles.",
                       "n": {
                        "m": "c5",
                        "why": "Hits d4, with your knight ready to jump to b4 or c7.",
                        "r": []
                       }
                      }
                     ]
                    }
                   },
                   {
                    "m": "e5",
                    "w": 40,
                    "why": "White pushes at once and hits your knight.",
                    "n": {
                     "m": "Nfd7",
                     "why": "The knight steps back and gets ready to hit e5 with ...c5.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "Nf3",
           "w": 25,
           "why": "Quiet development.",
           "n": {
            "m": "d6",
            "why": "Controls e5. Your plan is ...Nf6, ...O-O and a break with ...c5 or ...e5.",
            "r": [
             {
              "m": "Be2",
              "w": 60,
              "why": "White prepares to castle.",
              "n": {
               "m": "Nf6",
               "why": "Develops and hits e4.",
               "r": [
                {
                 "m": "Nc3",
                 "w": 100,
                 "why": "Protects e4.",
                 "n": {
                  "m": "O-O",
                  "why": "Castle before choosing a plan.",
                  "r": [
                   {
                    "m": "O-O",
                    "w": 100,
                    "why": "White castles.",
                    "n": {
                     "m": "Bg4",
                     "why": "Trades off the knight that guards d4, which eases your position.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             },
             {
              "m": "c3",
              "w": 40,
              "why": "White solidly supports d4.",
              "n": {
               "m": "Nf6",
               "why": "Develops and hits e4.",
               "r": [
                {
                 "m": "Bd3",
                 "w": 100,
                 "why": "Protects e4.",
                 "n": {
                  "m": "O-O",
                  "why": "Castle. A ...c5 or ...e5 break comes next.",
                  "r": [
                   {
                    "m": "O-O",
                    "w": 100,
                    "why": "White castles.",
                    "n": {
                     "m": "Nc6",
                     "why": "Develops and prepares ...e5 to hit the center.",
                     "r": []
                    }
                   }
                  ]
                 }
                }
               ]
              }
             }
            ]
           }
          },
          {
           "m": "c4",
           "w": 15,
           "why": "White builds a wide center.",
           "n": {
            "m": "d6",
            "why": "Controls e5 and prepares ...e5.",
            "r": [
             {
              "m": "Nc3",
              "w": 100,
              "why": "White develops.",
              "n": {
               "m": "e5",
               "why": "Hits the center before White finishes building it.",
               "r": [
                {
                 "m": "Nf3",
                 "w": 50,
                 "why": "White develops and keeps the tension.",
                 "n": {
                  "m": "exd4",
                  "why": "Opens the long diagonal for your bishop.",
                  "r": [
                   {
                    "m": "Nxd4",
                    "w": 100,
                    "why": "White takes back.",
                    "n": {
                     "m": "Nc6",
                     "why": "Develops and hits the d4 knight.",
                     "r": []
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "dxe5",
                 "w": 30,
                 "why": "White trades in the center.",
                 "n": {
                  "m": "dxe5",
                  "why": "Take back. If the queens come off, your king is fine on d8.",
                  "r": [
                   {
                    "m": "Qxd8+",
                    "w": 100,
                    "why": "White trades queens.",
                    "n": {
                     "m": "Kxd8",
                     "why": "With the queens gone, your king is safe in the center.",
                     "r": []
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "d5",
                 "w": 20,
                 "why": "White closes the center.",
                 "n": {
                  "m": "a5",
                  "why": "Stops White's b4 push and gives your knight c5 later.",
                  "r": []
                 }
                }
               ]
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "Nc3",
        "w": 15,
        "why": "White develops before pushing d4.",
        "n": {
         "m": "Bg7",
         "why": "The bishop takes the long diagonal.",
         "r": [
          {
           "m": "d4",
           "w": 60,
           "why": "White builds the center.",
           "n": {
            "m": "d6",
            "why": "Back in your main lines.",
            "r": []
           }
          },
          {
           "m": "f4",
           "w": 40,
           "why": "An early f4.",
           "n": {
            "m": "d6",
            "why": "The same setup as against the Austrian: ...Nf6 and castling come next.",
            "r": []
           }
          }
         ]
        }
       },
       {
        "m": "Nf3",
        "w": 10,
        "why": "White develops first.",
        "n": {
         "m": "Bg7",
         "why": "The bishop takes the long diagonal.",
         "r": [
          {
           "m": "d4",
           "w": 100,
           "why": "White builds the center.",
           "n": {
            "m": "d6",
            "why": "Back in your main lines.",
            "r": []
           }
          }
         ]
        }
       }
      ]
     }
    },
    {
     "m": "d4",
     "w": 40,
     "why": "White takes the center with the queen's pawn.",
     "n": {
      "m": "g6",
      "why": "Same Modern start: fianchetto first, then hit the center.",
      "r": [
       {
        "m": "c4",
        "w": 45,
        "why": "White grabs more space.",
        "n": {
         "m": "Bg7",
         "why": "Long diagonal, aiming at d4.",
         "r": [
          {
           "m": "Nc3",
           "w": 100,
           "why": "Development.",
           "n": {
            "m": "d6",
            "why": "Controls e5.",
            "r": [
             {
              "m": "e4",
              "w": 70,
              "why": "White builds a huge center.",
              "n": {
               "m": "e5",
               "why": "Strikes the center at once.",
               "r": [
                {
                 "m": "Nf3",
                 "w": 50,
                 "why": "White develops and keeps the tension.",
                 "n": {
                  "m": "exd4",
                  "why": "Opens the long diagonal for your bishop.",
                  "r": [
                   {
                    "m": "Nxd4",
                    "w": 100,
                    "why": "White takes back.",
                    "n": {
                     "m": "Nc6",
                     "why": "Develops and hits the d4 knight.",
                     "r": []
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "dxe5",
                 "w": 30,
                 "why": "White trades in the center.",
                 "n": {
                  "m": "dxe5",
                  "why": "Take back. If the queens come off, your king is fine on d8.",
                  "r": [
                   {
                    "m": "Qxd8+",
                    "w": 100,
                    "why": "White trades queens.",
                    "n": {
                     "m": "Kxd8",
                     "why": "With the queens gone, your king is safe in the center.",
                     "r": []
                    }
                   }
                  ]
                 }
                },
                {
                 "m": "d5",
                 "w": 20,
                 "why": "White closes the center.",
                 "n": {
                  "m": "a5",
                  "why": "Stops White's b4 push and gives your knight c5 later.",
                  "r": []
                 }
                }
               ]
              }
             },
             {
              "m": "Nf3",
              "w": 30,
              "why": "White develops before e4.",
              "n": {
               "m": "Bg4",
               "why": "Pins the knight that guards d4.",
               "r": []
              }
             }
            ]
           }
          }
         ]
        }
       },
       {
        "m": "e4",
        "w": 35,
        "why": "Transposes to the 1.e4 lines.",
        "n": {
         "m": "Bg7",
         "why": "The same position as 1.e4 g6 2.d4 Bg7, so your usual plans apply.",
         "r": []
        }
       },
       {
        "m": "Nf3",
        "w": 20,
        "why": "Flexible development.",
        "n": {
         "m": "Bg7",
         "why": "Long diagonal. White's next move decides which setup you reach.",
         "r": [
          {
           "m": "c4",
           "w": 40,
           "why": "White takes space.",
           "n": {
            "m": "d6",
            "why": "Controls e5 and prepares ...e5.",
            "r": []
           }
          },
          {
           "m": "Bf4",
           "w": 30,
           "why": "The London setup.",
           "n": {
            "m": "d6",
            "why": "Controls e5.",
            "r": [
             {
              "m": "e3",
              "w": 100,
              "why": "White builds the London.",
              "n": {
               "m": "Nd7",
               "why": "Prepares ...e5 to hit the f4 bishop and the center.",
               "r": []
              }
             }
            ]
           }
          },
          {
           "m": "g3",
           "w": 30,
           "why": "White fianchettoes.",
           "n": {
            "m": "d6",
            "why": "Controls e5. ...Nf6, castling and ...e5 come next.",
            "r": []
           }
          }
         ]
        }
       }
      ]
     }
    },
    {
     "m": "Nf3",
     "w": 7,
     "why": "A flexible first move.",
     "n": {
      "m": "g6",
      "why": "The fianchetto works here too.",
      "r": [
       {
        "m": "d4",
        "w": 50,
        "why": "Into the 1.d4 lines.",
        "n": {
         "m": "Bg7",
         "why": "Long diagonal.",
         "r": []
        }
       },
       {
        "m": "c4",
        "w": 30,
        "why": "The English setup.",
        "n": {
         "m": "Bg7",
         "why": "Long diagonal.",
         "r": []
        }
       },
       {
        "m": "e4",
        "w": 20,
        "why": "Into the 1.e4 lines.",
        "n": {
         "m": "Bg7",
         "why": "Long diagonal.",
         "r": [
          {
           "m": "d4",
           "w": 100,
           "why": "White builds the center.",
           "n": {
            "m": "d6",
            "why": "Back in your main lines.",
            "r": []
           }
          }
         ]
        }
       }
      ]
     }
    },
    {
     "m": "c4",
     "w": 3,
     "why": "The English Opening.",
     "n": {
      "m": "g6",
      "why": "Fianchetto again.",
      "r": [
       {
        "m": "Nc3",
        "w": 100,
        "why": "Development.",
        "n": {
         "m": "Bg7",
         "why": "Long diagonal.",
         "r": [
          {
           "m": "g3",
           "w": 100,
           "why": "White fianchettoes too.",
           "n": {
            "m": "d6",
            "why": "Controls e5. ...e5 and ...Nc6 make a solid setup against the English.",
            "r": []
           }
          }
         ]
        }
       }
      ]
     }
    }
   ]
  }
 }
];
if (typeof module !== "undefined") module.exports = LIBRARY;
