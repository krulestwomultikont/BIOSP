// Dane wykazu. Każdą zmianę dopisz także w "historia".
const WYKAZ = {
 "stan": "02.01.2027",
 "regiony": [
  {
   "nazwa": "Domena Krulewska",
   "herb": "herb_gryfionow",
   "dzielnice": [
    "Brama Gryfiona",
    "Dzielnica Świątynna",
    "Kuźnie",
    "Lipowe Pola",
    "Młyny Dolne",
    "Nabrzeże Latarników",
    "Nowe Trójmiasto",
    "Ogrody Lewosławia",
    "Osiedle Botów Krulewskich",
    "Podzamcze",
    "Port Tarkwiński",
    "Rogatki Wschodnie",
    "Stare Trójmiasto",
    "Targowisko",
    "Tarkwinogród Zachodni",
    "Wysokie Mury",
    "Wzgórze Krulewskie",
    "Zarzecze"
   ]
  },
  {
   "nazwa": "Księstwo Świnków",
   "herb": "herb-swinia",
   "prowincje": [
    {
     "nazwa": "Prowincja Dolnoświdnicka",
     "kraina": "Ziemia Świdnicka",
     "siedziba": "Świdnik Dolny",
     "tytul": "Baron Prowincji Dolnoświdnickiej",
     "podstawa": "art. 5 ust. 1",
     "gminy": [
      {
       "nazwa": "Cierniów",
       "miejska": false
      },
      {
       "nazwa": "Klękowice",
       "miejska": false
      },
      {
       "nazwa": "Korwienica",
       "miejska": true
      },
      {
       "nazwa": "Lśniewo",
       "miejska": false
      },
      {
       "nazwa": "Mgiełczyn",
       "miejska": false
      },
      {
       "nazwa": "Podskale",
       "miejska": false
      },
      {
       "nazwa": "Rozłogi",
       "miejska": false
      },
      {
       "nazwa": "Świdnik Dolny",
       "miejska": false
      },
      {
       "nazwa": "Wrzaskowice",
       "miejska": true
      }
     ]
    },
    {
     "nazwa": "Prowincja Złotokłoska",
     "kraina": "Ziemia Złotokłosa",
     "siedziba": "Złotokłos",
     "tytul": "Baron Prowincji Złotokłoskiej",
     "podstawa": "art. 5 ust. 1",
     "gminy": [
      {
       "nazwa": "Chlebowiec",
       "miejska": false
      },
      {
       "nazwa": "Dąbrowa Ciemna",
       "miejska": false
      },
      {
       "nazwa": "Głębinów",
       "miejska": false
      },
      {
       "nazwa": "Jaworznica",
       "miejska": false
      },
      {
       "nazwa": "Młynary Świńskie",
       "miejska": false
      },
      {
       "nazwa": "Nawłoć Górna",
       "miejska": false
      },
      {
       "nazwa": "Pszeniczniki",
       "miejska": false
      },
      {
       "nazwa": "Snopów",
       "miejska": false
      },
      {
       "nazwa": "Złotokłos",
       "miejska": false
      },
      {
       "nazwa": "Żytnica",
       "miejska": false
      }
     ]
    },
    {
     "nazwa": "Prowincja Starorudzka",
     "kraina": "Ziemia Starorudzka",
     "siedziba": "Stara Ruda",
     "tytul": "Baron Prowincji Starorudzkiej",
     "podstawa": "art. 5 ust. 1",
     "gminy": [
      {
       "nazwa": "Hutniki",
       "miejska": false
      },
      {
       "nazwa": "Kopalnica",
       "miejska": false
      },
      {
       "nazwa": "Miedziany Bród",
       "miejska": false
      },
      {
       "nazwa": "Rudzianka",
       "miejska": false
      },
      {
       "nazwa": "Smętownia",
       "miejska": false
      },
      {
       "nazwa": "Stara Ruda",
       "miejska": false
      },
      {
       "nazwa": "Żużlowiec",
       "miejska": false
      }
     ]
    },
    {
     "nazwa": "Prowincja Szkarłatnej Wstęgi",
     "kraina": "Ziemie Szkarłatnej Wstęgi",
     "siedziba": "Szkarłatów",
     "tytul": "",
     "podstawa": "art. 6",
     "gminy": [
      {
       "nazwa": "Czerwony Jar",
       "miejska": false
      },
      {
       "nazwa": "Karmazynów",
       "miejska": false
      },
      {
       "nazwa": "Koralin Świński",
       "miejska": false
      },
      {
       "nazwa": "Makowiska",
       "miejska": false
      },
      {
       "nazwa": "Szkarłatów",
       "miejska": false
      },
      {
       "nazwa": "Wstążnica",
       "miejska": false
      },
      {
       "nazwa": "Zakole",
       "miejska": false
      }
     ]
    },
    {
     "nazwa": "Prowincja Gór Pryzmatycznych",
     "kraina": "Góry Pryzmatyczne",
     "siedziba": "Kryształowiec",
     "tytul": "",
     "podstawa": "art. 6",
     "gminy": [
      {
       "nazwa": "Kryształowiec",
       "miejska": false
      },
      {
       "nazwa": "Siedem Barw",
       "miejska": false
      },
      {
       "nazwa": "Tęczowa Przełęcz",
       "miejska": false
      }
     ]
    }
   ],
   "miasta": [
    {
     "nazwa": "Świdnik",
     "kraina": "Ziemia Świdnicka",
     "tytul": "Hrabia Świdnicki",
     "podstawa": "art. 5 ust. 2"
    },
    {
     "nazwa": "Zielonogród Świdnicki",
     "kraina": "Ziemia Świdnicka",
     "tytul": "Markiz Zielonogrodu Świdnickiego",
     "podstawa": "art. 5 ust. 2"
    },
    {
     "nazwa": "Zacisze Pryzmatyczne",
     "kraina": "Góry Pryzmatyczne",
     "tytul": "Hrabia Zacisza Pryzmatycznego",
     "podstawa": "art. 5 ust. 2"
    }
   ]
  },
  {
   "nazwa": "Księstwo Strigallorów",
   "herb": "herb-sowy",
   "prowincje": [
    {
     "nazwa": "Prowincja Ganozewszańska",
     "kraina": "Ziemia Ganozewszańska",
     "siedziba": "Słowienin",
     "tytul": "",
     "podstawa": "art. 6",
     "gminy": [
      {
       "nazwa": "Alderczyn",
       "miejska": false
      },
      {
       "nazwa": "Myślików",
       "miejska": false
      },
      {
       "nazwa": "Rudowilk",
       "miejska": false
      },
      {
       "nazwa": "Słowienin",
       "miejska": true
      }
     ]
    },
    {
     "nazwa": "Prowincja Wyżyny Północne",
     "kraina": "Ziemie Wyżyny Północnej",
     "siedziba": "Wyżywnik",
     "tytul": "Hrabina Wyżyn Północnych",
     "podstawa": "art. 5 ust. 1",
     "gminy": [
      {
       "nazwa": "Grodziszczko",
       "miejska": false
      },
      {
       "nazwa": "Skrzeblina",
       "miejska": false
      },
      {
       "nazwa": "Stoczew",
       "miejska": false
      },
      {
       "nazwa": "Śnieżnołęka",
       "miejska": false
      },
      {
       "nazwa": "Uroczysko Wilcze",
       "miejska": false
      },
      {
       "nazwa": "Wilkarów",
       "miejska": true
      },
      {
       "nazwa": "Wyżywnik",
       "miejska": false
      }
     ]
    },
    {
     "nazwa": "Prowincja Gór Purpurowych",
     "kraina": "Góry Purpurowe",
     "siedziba": "Krwawica",
     "tytul": "",
     "podstawa": "art. 6",
     "gminy": [
      {
       "nazwa": "Astrologowa Wieża",
       "miejska": false
      },
      {
       "nazwa": "Krwawica",
       "miejska": false
      }
     ]
    },
    {
     "nazwa": "Prowincja Pogranicze Sowie",
     "kraina": "Ziemia Sowigrodzka",
     "siedziba": "Stanica Pogranicza",
     "tytul": "Markiz Pogranicza Sowiego",
     "podstawa": "art. 5 ust. 1",
     "gminy": [
      {
       "nazwa": "Lśniówka",
       "miejska": false
      },
      {
       "nazwa": "Nocne Pióra",
       "miejska": false
      },
      {
       "nazwa": "Rogowice",
       "miejska": true
      },
      {
       "nazwa": "Słotnica",
       "miejska": false
      },
      {
       "nazwa": "Sowigród",
       "miejska": true
      },
      {
       "nazwa": "Stanica Pogranicza",
       "miejska": false
      }
     ]
    }
   ],
   "miasta": [
    {
     "nazwa": "Ganozewsze",
     "kraina": "Ziemia Ganozewszańska",
     "tytul": "Markiz Ganozewsza",
     "podstawa": "art. 5 ust. 2"
    },
    {
     "nazwa": "Złota Grań",
     "kraina": "Góry Purpurowe",
     "tytul": "Baron Złotej Grani",
     "podstawa": "art. 5 ust. 2"
    }
   ]
  },
  {
   "nazwa": "Księstwo Suma",
   "herb": "herb-sum",
   "prowincje": [
    {
     "nazwa": "Prowincja Archipelag Trzech Gwiazd",
     "kraina": "Archipelag Trzech Gwiazd",
     "siedziba": "Port Centralny",
     "tytul": "Markiz Archipelagu Trzech Gwiazd",
     "podstawa": "art. 5 ust. 1",
     "gminy": [
      {
       "nazwa": "Grozimir",
       "miejska": false
      },
      {
       "nazwa": "Jantarowiec",
       "miejska": true
      },
      {
       "nazwa": "Kwiatogród",
       "miejska": false
      },
      {
       "nazwa": "Łozowice",
       "miejska": false
      },
      {
       "nazwa": "Port Centralny",
       "miejska": true
      },
      {
       "nazwa": "Przeborowo",
       "miejska": false
      },
      {
       "nazwa": "Stawogród",
       "miejska": false
      }
     ]
    },
    {
     "nazwa": "Prowincja Marchia Dorzecza Zachodniego",
     "kraina": "Marchia Dorzecza Zachodniego",
     "siedziba": "Trzaskogród",
     "tytul": "Hrabina Marchii Dorzecza Zachodniego",
     "podstawa": "art. 5 ust. 1",
     "gminy": [
      {
       "nazwa": "Górnomorze",
       "miejska": false
      },
      {
       "nazwa": "Korzenica",
       "miejska": false
      },
      {
       "nazwa": "Nadrucz",
       "miejska": false
      },
      {
       "nazwa": "Trzaskogród",
       "miejska": true
      }
     ]
    },
    {
     "nazwa": "Prowincja Ziemia Mglistograni",
     "kraina": "Ziemia Mglistograni",
     "siedziba": "Mglistograń",
     "tytul": "Baron Ziemi Mglistograni",
     "podstawa": "art. 5 ust. 1",
     "gminy": [
      {
       "nazwa": "Drzewienica",
       "miejska": false
      },
      {
       "nazwa": "Mglistograń",
       "miejska": false
      },
      {
       "nazwa": "Mszarowice",
       "miejska": false
      },
      {
       "nazwa": "Rdzawiec",
       "miejska": false
      },
      {
       "nazwa": "Wilczarka",
       "miejska": false
      }
     ]
    }
   ],
   "miasta": []
  },
  {
   "nazwa": "Księstwo Binturonga",
   "herb": "herb-binturong",
   "prowincje": [
    {
     "nazwa": "Prowincja Pomorze Południowe",
     "kraina": "Pomorze Południowe",
     "siedziba": "Binturów Morski",
     "tytul": "Baron Pomorza Południowego",
     "podstawa": "art. 5 ust. 1",
     "gminy": [
      {
       "nazwa": "Binturów Morski",
       "miejska": false
      },
      {
       "nazwa": "Bursztynowe Sieci",
       "miejska": false
      },
      {
       "nazwa": "Kotwicznia",
       "miejska": false
      },
      {
       "nazwa": "Solniki",
       "miejska": false
      },
      {
       "nazwa": "Zatoka Głęboka",
       "miejska": false
      }
     ]
    },
    {
     "nazwa": "Prowincja Ziemie Wydm Wschodnich",
     "kraina": "Ziemie Wydm Wschodnich",
     "siedziba": "Wydmowiec",
     "tytul": "Baron Wydm Wschodnich",
     "podstawa": "art. 5 ust. 1",
     "gminy": [
      {
       "nazwa": "Lotne Piaski",
       "miejska": false
      },
      {
       "nazwa": "Oaza Binturonga",
       "miejska": false
      },
      {
       "nazwa": "Piaskowa Straż",
       "miejska": false
      },
      {
       "nazwa": "Suchy Port",
       "miejska": false
      },
      {
       "nazwa": "Wydmowiec",
       "miejska": false
      }
     ]
    },
    {
     "nazwa": "Prowincja Ziemie Lasów Południowych",
     "kraina": "Ziemie Lasów Południowych",
     "siedziba": "Gród Klanu Felorków Leśnych",
     "tytul": "Markiz Lasów Południowych",
     "podstawa": "art. 5 ust. 1",
     "gminy": [
      {
       "nazwa": "Gród Klanu Felorków Leśnych",
       "miejska": true
      },
      {
       "nazwa": "Leśne Ogony",
       "miejska": false
      },
      {
       "nazwa": "Mszysty Dąb",
       "miejska": false
      },
      {
       "nazwa": "Paprociowa Dolina",
       "miejska": false
      },
      {
       "nazwa": "Puszczańska Brama",
       "miejska": false
      }
     ]
    }
   ],
   "miasta": []
  },
  {
   "nazwa": "Księstwo Margarity",
   "herb": "herb-zaba",
   "prowincje": [
    {
     "nazwa": "Prowincja Ziemie Księżycowego Półwyspu",
     "kraina": "Ziemie Księżycowego Półwyspu",
     "siedziba": "Bonisławiec",
     "tytul": "Hrabina Księżycowego Półwyspu",
     "podstawa": "art. 5 ust. 1",
     "gminy": [
      {
       "nazwa": "Bonisławiec",
       "miejska": true
      },
      {
       "nazwa": "Księżycowa Przystań",
       "miejska": false
      },
      {
       "nazwa": "Nów Rycerski",
       "miejska": false
      },
      {
       "nazwa": "Pełnia",
       "miejska": false
      },
      {
       "nazwa": "Perłowice",
       "miejska": false
      },
      {
       "nazwa": "Półksiężyc",
       "miejska": false
      },
      {
       "nazwa": "Srebrny Przylądek",
       "miejska": false
      },
      {
       "nazwa": "Wydrzyska",
       "miejska": false
      }
     ]
    },
    {
     "nazwa": "Prowincja Wyspy Bagienne",
     "kraina": "Wyspy Bagienne",
     "siedziba": "Margaritowo",
     "tytul": "Baron Wysp Bagiennych",
     "podstawa": "art. 5 ust. 1",
     "gminy": [
      {
       "nazwa": "Margaritowo",
       "miejska": false
      },
      {
       "nazwa": "Trzcinowe Wyspy",
       "miejska": false
      },
      {
       "nazwa": "Wyspa Czapli",
       "miejska": false
      }
     ]
    },
    {
     "nazwa": "Prowincja Kraina Bagien Zachodnich",
     "kraina": "Kraina Bagien Zachodnich",
     "siedziba": "Klasztorzysko",
     "tytul": "Baron Krainy Bagien Zachodnich",
     "podstawa": "art. 5 ust. 1",
     "gminy": [
      {
       "nazwa": "Czarne Topielisko",
       "miejska": false
      },
      {
       "nazwa": "Klasztorzysko",
       "miejska": false
      },
      {
       "nazwa": "Olszowe Grzęzy",
       "miejska": false
      },
      {
       "nazwa": "Rechotnica",
       "miejska": false
      },
      {
       "nazwa": "Torfowiska",
       "miejska": false
      },
      {
       "nazwa": "Żabie Mokradła",
       "miejska": false
      }
     ]
    }
   ],
   "miasta": []
  },
  {
   "nazwa": "Księstwo Kirina",
   "herb": "herb-kirin",
   "prowincje": [
    {
     "nazwa": "Prowincja Ziemie Srebrnej Łuski",
     "kraina": "Ziemie Srebrnej Łuski",
     "siedziba": "Srebrnołusk",
     "tytul": "",
     "podstawa": "art. 6",
     "gminy": [
      {
       "nazwa": "Kurozwęki",
       "miejska": false
      },
      {
       "nazwa": "Łęczarów",
       "miejska": false
      },
      {
       "nazwa": "Malawica",
       "miejska": false
      },
      {
       "nazwa": "Płaskogród",
       "miejska": true
      },
      {
       "nazwa": "Srebrnołusk",
       "miejska": true
      }
     ]
    },
    {
     "nazwa": "Prowincja Ziemie Bursztynowego Brzegu",
     "kraina": "Ziemie Bursztynowego Brzegu",
     "siedziba": "Bursztynowy Brzeg",
     "tytul": "Hrabia Ziemi Bursztynowego Brzegu",
     "podstawa": "art. 5 ust. 1",
     "gminy": [
      {
       "nazwa": "Bursztynowy Brzeg",
       "miejska": false
      },
      {
       "nazwa": "Czarnobór",
       "miejska": false
      },
      {
       "nazwa": "Gromnica",
       "miejska": true
      },
      {
       "nazwa": "Sierchnia",
       "miejska": false
      },
      {
       "nazwa": "Żarnowoda",
       "miejska": false
      }
     ]
    },
    {
     "nazwa": "Prowincja Kraina Siedmiu Wirów",
     "kraina": "Kraina Siedmiu Wirów",
     "siedziba": "Zamek Siedmiu Wirów",
     "tytul": "Baron Krainy Siedmiu Wirów",
     "podstawa": "art. 5 ust. 1",
     "gminy": [
      {
       "nazwa": "Kamienica Wichrowa",
       "miejska": false
      },
      {
       "nazwa": "Mroźnica",
       "miejska": false
      },
      {
       "nazwa": "Olszanka Ciemna",
       "miejska": false
      },
      {
       "nazwa": "Olszebórz",
       "miejska": true
      },
      {
       "nazwa": "Spopielce",
       "miejska": false
      },
      {
       "nazwa": "Zamek Siedmiu Wirów",
       "miejska": false
      }
     ]
    }
   ],
   "miasta": []
  },
  {
   "nazwa": "Księstwo Kwiatosmoka",
   "herb": "herb-kwiatosmok",
   "prowincje": [
    {
     "nazwa": "Prowincja Ziemie Fejsbukowskie",
     "kraina": "Ziemie Fejsbukowskie",
     "siedziba": "Nowegrad",
     "tytul": "Hrabia Ziemi Fejsbukowskiej",
     "podstawa": "art. 5 ust. 1",
     "gminy": [
      {
       "nazwa": "Białokrzew",
       "miejska": false
      },
      {
       "nazwa": "Czartowice",
       "miejska": false
      },
      {
       "nazwa": "Dębrówka",
       "miejska": false
      },
      {
       "nazwa": "Głazowiec",
       "miejska": false
      },
      {
       "nazwa": "Iskrów",
       "miejska": false
      },
      {
       "nazwa": "Kamieniec Widmowy",
       "miejska": false
      },
      {
       "nazwa": "Lechowice",
       "miejska": false
      },
      {
       "nazwa": "Mroczno",
       "miejska": false
      },
      {
       "nazwa": "Nowegrad",
       "miejska": true
      },
      {
       "nazwa": "Ostrełka",
       "miejska": false
      },
      {
       "nazwa": "Płomieńsk",
       "miejska": false
      },
      {
       "nazwa": "Runorośl",
       "miejska": false
      },
      {
       "nazwa": "Stracholin",
       "miejska": true
      }
     ]
    },
    {
     "nazwa": "Prowincja Ziemie Youtubowskie",
     "kraina": "Ziemie Youtubowskie",
     "siedziba": "Żelazogród",
     "tytul": "Baron Ziemi Youtubowskiej",
     "podstawa": "art. 5 ust. 1",
     "gminy": [
      {
       "nazwa": "Blaskowiec",
       "miejska": false
      },
      {
       "nazwa": "Cisomir",
       "miejska": true
      },
      {
       "nazwa": "Dymogóra",
       "miejska": false
      },
      {
       "nazwa": "Gniewice",
       "miejska": false
      },
      {
       "nazwa": "Jasnolas",
       "miejska": false
      },
      {
       "nazwa": "Karminów",
       "miejska": false
      },
      {
       "nazwa": "Lisienko",
       "miejska": false
      },
      {
       "nazwa": "Niewierz",
       "miejska": false
      },
      {
       "nazwa": "Pająkowice",
       "miejska": false
      },
      {
       "nazwa": "Rykowisko",
       "miejska": false
      },
      {
       "nazwa": "Sępia Dolina",
       "miejska": false
      },
      {
       "nazwa": "Tarnowiec Leśny",
       "miejska": false
      },
      {
       "nazwa": "Zmrocze",
       "miejska": false
      },
      {
       "nazwa": "Żelazogród",
       "miejska": true
      }
     ]
    },
    {
     "nazwa": "Prowincja Ziemie Twitterowskie",
     "kraina": "Ziemie Twitterowskie",
     "siedziba": "Mroczniewo",
     "tytul": "Markiz Ziemi Twitterowskiej",
     "podstawa": "art. 5 ust. 1",
     "gminy": [
      {
       "nazwa": "Dąbrowa Ciemna",
       "miejska": false
      },
      {
       "nazwa": "Mroczniewo",
       "miejska": true
      },
      {
       "nazwa": "Radoszów Cichy",
       "miejska": false
      },
      {
       "nazwa": "Siedlisko Widm",
       "miejska": false
      },
      {
       "nazwa": "Skrzeblina",
       "miejska": false
      },
      {
       "nazwa": "Smolary",
       "miejska": false
      },
      {
       "nazwa": "Sokolnik Mroczny",
       "miejska": false
      },
      {
       "nazwa": "Studnia Cieni",
       "miejska": false
      },
      {
       "nazwa": "Tarnowica",
       "miejska": false
      }
     ]
    },
    {
     "nazwa": "Prowincja Ziemie Discordowskie",
     "kraina": "Ziemie Discordowskie",
     "siedziba": "Skalistogród",
     "tytul": "Baron Ziemi Discordowskiej",
     "podstawa": "art. 5 ust. 1",
     "gminy": [
      {
       "nazwa": "Brzeziniec Dolny",
       "miejska": false
      },
      {
       "nazwa": "Ciechorad",
       "miejska": false
      },
      {
       "nazwa": "Grzmiączka",
       "miejska": false
      },
      {
       "nazwa": "Krwawica",
       "miejska": false
      },
      {
       "nazwa": "Łanice",
       "miejska": false
      },
      {
       "nazwa": "Skalistogród",
       "miejska": true
      },
      {
       "nazwa": "Suchobór",
       "miejska": false
      },
      {
       "nazwa": "Szepcze",
       "miejska": false
      },
      {
       "nazwa": "Węgród",
       "miejska": false
      }
     ]
    },
    {
     "nazwa": "Prowincja Ziemie Instagramowskie",
     "kraina": "Ziemie Instagramowskie",
     "siedziba": "Szkaradów Wielki",
     "tytul": "",
     "podstawa": "art. 6",
     "gminy": [
      {
       "nazwa": "Ciechorad",
       "miejska": false
      },
      {
       "nazwa": "Dymogóra",
       "miejska": false
      },
      {
       "nazwa": "Nawłoć Górna",
       "miejska": false
      },
      {
       "nazwa": "Runowiec",
       "miejska": false
      },
      {
       "nazwa": "Szkaradów Wielki",
       "miejska": true
      },
      {
       "nazwa": "Świerdnica",
       "miejska": false
      },
      {
       "nazwa": "Wichrowice",
       "miejska": false
      }
     ]
    }
   ],
   "miasta": []
  }
 ],
 "historia": [
  {
   "data": "03.01.2027",
   "opis": "Podział Domeny Krulewskiej na 18 dzielnic (wchodzi w życie tego dnia).",
   "podstawa": "art. 28 i załącznik do ustawy z 02.01.2027 r. o ustroju Domeny Krulewskiej (Kr. Dz. U. z 2027 r. poz. 2)"
  },
  {
   "data": "02.01.2027",
   "opis": "Pierwszy wykaz: 26 prowincji ziemskich, 5 miast szlacheckich na prawach prowincji i 171 gmin.",
   "podstawa": "art. 5–8 i załączniki do ustawy z 02.01.2027 r. o podziale terytorialnym Korony Krulestwa Multikont (Kr. Dz. U. z 2027 r. poz. 1)"
  }
 ]
};
