const LIBRARY = [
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
         "why": "Fianchetto, as in your Modern.",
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
