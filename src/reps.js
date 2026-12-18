const REPS = [
 {
  "id": "larsen",
  "name": "Nimzo-Larsen (1.b3)",
  "side": "w",
  "intro": "Your White repertoire. You open 1.b3 and put the bishop on b2, where it pressures e5 and the long diagonal. Against ...e5 you pin the c6 knight with Bb5 and hit e5 with f4. Against ...d5 you develop calmly (Nf3, e3, Be2) and hit the center from the side with c4.",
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
  "id": "modern",
  "name": "Modern Defense",
  "side": "b",
  "intro": "Your main Black repertoire. You answer nearly everything with ...g6 and ...Bg7, let White build a center, then hit it with ...a6 and ...b5, ...c5 or ...e5. The Pirc and King's Indian below are your backups with the same ...g6, ...Bg7, ...d6 setup.",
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
 },
 {
  "id": "pirc",
  "name": "Pirc Defense",
  "side": "b",
  "intro": "Backup against 1.e4. Instead of 1...g6 you start with ...d6 and ...Nf6, so the knight hits e4 early. It's a good choice against players who like the Be3, Qd2 attack, because your ...c6 and ...b5 plan is ready for their long castling.",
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
  "id": "kid",
  "name": "King's Indian Defense",
  "side": "b",
  "intro": "Backup against 1.d4 with c4. You start with 1...Nf6 so White can't take e4 for free, then set up ...g6, ...Bg7, ...d6 and strike with ...e5 (or ...c5 against the Averbakh and Four Pawns).",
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
 }
];
if (typeof module !== "undefined") module.exports = REPS;
