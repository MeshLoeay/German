import React, { useState, useEffect, useRef } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';

//
import Grad4 from './Grad4/Grad4';
import Lektion2X1 from './Grad4/Lektion2X1';
import Lektion3X1 from './Grad4/Lektion3X1';
import Lektion2Exercises from './Grad4/Lektion2Exercises';
import Lektion3Exercises from './Grad4/Lektion3Exercises';
import Lektion3Words from './Grad4/Lektion3Words';
import GermanPractice from './Grad4/GermanPractice';
import Lektion4X1 from './Grad4/Lektion4X1';
import Lektion5X1 from './Grad4/Lektion5X1';
import Lektion4Exercises from './Grad4/Lektion4Exercises';
import Lektion6X1 from './Grad4/Lektion6X1';
import Lektion6Exercises from './Grad4/Lektion6Exercises';
import Lektion7X1 from './Grad4/Lektion7X1';
import Lektion7Exercises from './Grad4/Lektion7Exercises';
//
import Term2Lektion1 from './Grad4/Term2/Term2Lektion1';
import Term2Lektion1Exercises from './Grad4/Term2/Term2Lektion1Exercises';
import Term2Lektion1Exercises2 from './Grad4/Term2/Term2Lektion1Exercises2';
import Term2Lektion1Exercises3 from './Grad4/Term2/Term2Lektion1Exercises3';
import Term2Lektion1Exercises4 from './Grad4/Term2/Term2Lektion1Exercises4';
import Term2Lektion4 from './Grad4/Term2/Term2Lektion4';
//
import Colors from './Colors/Colors';
import Alphabet from './Alphabet/Alphabet';
import GermanNumbersApp from './Numbers/Numbers';
import Wochentage from './Wochentage/Wochentage';
import Monate from './Monate/Monate';
import ReverseWords from './ReverseWords/ReverseWords';
import Animals from './Animals/Animals';
import FruitAndVegetables from './FruitAndVegetables/FruitAndVegetables';
import Country from './Country/Country';
import Uhr from './Uhr/Uhr';
import Music from './Music/Music';
import TypeOfMeat from './TypeOfMeat/TypeOfMeat';
import TypeOfFish from './TypeOfFish/TypeOfFish';
import M5bozat from './M5bozat/M5bozat';
import Talagaa from './Talagaa/Talagaa';
import Matba5 from './Matba5/Matba5';
import Tawapel from './Tawapel/Tawapel';
import Hamam from './Hamam/Hamam';
import Similar from './Similar/Similar';
import Akkusativ from './Akkusativ/Akkusativ';
import Dativ from './Dativ/Dativ';
import GermanVerbsApp from './GermanVerbsApp/GermanVerbsApp';
import Mdrassa from './Mdrassa/Mdrassa';
import Malapes from './Malapes/Malapes';
import Sentences100FromLife from './Sentences100FromLife/Sentences100FromLife';

//
import Gdwal from './Gdwal/Gdwal';

//
import Shahd from './Shahd/Shahd';

//
import SentencesFromLife from './SentencesFromLife/SentencesFromLife';
// Imports
import Sentences1 from './SentencesFromLife/Sentences1';
import Sentences2 from './SentencesFromLife/Sentences2';
import Sentences3 from './SentencesFromLife/Sentences3';
import Sentences4 from './SentencesFromLife/Sentences4';
import Sentences5 from './SentencesFromLife/Sentences5';
import Sentences6 from './SentencesFromLife/Sentences6';
import Sentences7 from './SentencesFromLife/Sentences7';
import Sentences8 from './SentencesFromLife/Sentences8';
import Sentences9 from './SentencesFromLife/Sentences9';
import Sentences10 from './SentencesFromLife/Sentences10';
import Sentences11 from './SentencesFromLife/Sentences11';
import Sentences12 from './SentencesFromLife/Sentences12';
import Sentences13 from './SentencesFromLife/Sentences13';
import Sentences14 from './SentencesFromLife/Sentences14';
import Sentences15 from './SentencesFromLife/Sentences15';
import Sentences16 from './SentencesFromLife/Sentences16';
import Sentences17 from './SentencesFromLife/Sentences17';
import Sentences18 from './SentencesFromLife/Sentences18';
import Sentences19 from './SentencesFromLife/Sentences19';
import Sentences20 from './SentencesFromLife/Sentences20';
import Sentences21 from './SentencesFromLife/Sentences21';
import Sentences22 from './SentencesFromLife/Sentences22';
import Sentences23 from './SentencesFromLife/Sentences23';
import Sentences24 from './SentencesFromLife/Sentences24';

//
import DerWords from './DerWords/DerWords';
import DasWords from './DasWords/DasWords';
import DieWords from './DieWords/DieWords';

//
import EndDer from './EndDer/EndDer';
import EndDerNew from './EndDer/EndDerNew';
import EndDerEr from './EndDer/EndDerEr';
import EndDerLing from './EndDer/EndDerLing';
import EndDerIsmus from './EndDer/EndDerIsmus';
import EndDerIst from './EndDer/EndDerIst';
import EndDerOr from './EndDer/EndDerOr';
import EndDerAnt from './EndDer/EndDerAnt';
import EndDerEnt from './EndDer/EndDerEnt';
import EndDerIker from './EndDer/EndDerIker';
import EndDerEur from './EndDer/EndDerEur';
import EndDerLoge from './EndDer/EndDerLoge';
import EndDerOge from './EndDer/EndDerOge';
import EndDerAr from './EndDer/EndDerAr';
import EndDerÄr from './EndDer/EndDerÄr';
import EndDerIer from './EndDer/EndDerIer';
import EndDerAst from './EndDer/EndDerAst';
import EndDerIch from './EndDer/EndDerIch';
import EndDerIg from './EndDer/EndDerIg';
import EndDerUs from './EndDer/EndDerUs';
import EndDerEn from './EndDer/EndDerEn';
import EndDerEl from './EndDer/EndDerEl';
import EndDerLer from './EndDer/EndDerLer';
import EndDerNer from './EndDer/EndDerNer';


//
import EndDas from './EndDas/EndDas';
import EndDasNew from './EndDas/EndDasNew';
import EndDasChen from './EndDas/EndDasChen';
import EndDasLein from './EndDas/EndDasLein';
import EndDasMent from './EndDas/EndDasMent';
import EndDasUm from './EndDas/EndDasUm';
import EndDasMa from './EndDas/EndDasMa';
import EndDasO from './EndDas/EndDasO';
import EndDasTum from './EndDas/EndDasTum';
import EndDasNis from './EndDas/EndDasNis';
import EndDasZeug from './EndDas/EndDasZeug';
import EndDasEtt from './EndDas/EndDasEtt';
import EndDasGramm from './EndDas/EndDasGramm';
import EndDasIum from './EndDas/EndDasIum';
import EndDasEck from './EndDas/EndDasEck';
import EndDasTel from './EndDas/EndDasTel';
import EndDasAr from './EndDas/EndDasAr';
import EndDasAt from './EndDas/EndDasAt';
import EndDasAl from './EndDas/EndDasAl';



//
import EndDie from './EndDie/EndDie';
import EndDieKeit from './EndDie/EndDieKeit';
import EndDieSchaft from './EndDie/EndDieSchaft';
import EndDieTion from './EndDie/EndDieTion';
import EndDieTät from './EndDie/EndDieTät';
import EndDieIk from './EndDie/EndDieIk';
import EndDieIe from './EndDie/EndDieIe';
import EndDieEi from './EndDie/EndDieEi';
import EndDieUr from './EndDie/EndDieUr';
import EndDieE from './EndDie/EndDieE';
import EndDieEnz from './EndDie/EndDieEnz';
import EndDieAnz from './EndDie/EndDieAnz';
import EndDieSion from './EndDie/EndDieSion';
import EndDieAde from './EndDie/EndDieAde';
import EndDieAge from './EndDie/EndDieAge';
import EndDieIsse from './EndDie/EndDieIsse';
import EndDieItis from './EndDie/EndDieItis';
import EndDieIve from './EndDie/EndDieIve';
import EndDieUre from './EndDie/EndDieUre';
import EndDieEsse from './EndDie/EndDieEsse';
import EndDieIne from './EndDie/EndDieIne';
import EndDieEtte from './EndDie/EndDieEtte';
import EndDieElle from './EndDie/EndDieElle';
import EndDieAnce from './EndDie/EndDieAnce';
import EndDieOse from './EndDie/EndDieOse';




//
import WFragen from './WFragen/WFragen';

import WohinInDen from './WFragen/WohinInDen';
import WohinIns from './WFragen/WohinIns';
import WohinInDie from './WFragen/WohinInDie';
import WohinOufDen from './WFragen/WohinOufDen';
import WohinNach from './WFragen/WohinNach';
// import WohinIn from './WFragen/WohinIn';
import WohinZu from './WFragen/WohinZu';



//
import AllTopic from './AllTopic/AllTopic';
import ImportWords from './AllTopic/ImportWords';
// import Family from './AllTopic/Family';
import Dameer from './AllTopic/Dameer';
import T7eyat from './AllTopic/T7eyat';
import NumbersAndMath from './AllTopic/NumbersAndMath';
import CityAndTransport from './AllTopic/CityAndTransport';
// import GermanVerbsApp from './GermanVerbsApp/GermanVerbsApp';
import Jops from './AllTopic/Jops';
import Abrag from './AllTopic/Abrag';
import Logat from './AllTopic/Logat';
import TimeAndDatePage from './AllTopic/TimeAndDatePage';
import TravelPage from './AllTopic/TravelPage';
import SchoolAndEducationPage from './AllTopic/SchoolAndEducationPage';
import EssenUndWasser from './AllTopic/EssenUndWasser';
import Shapes from './AllTopic/Shapes';
import BodyAndHelthy from './AllTopic/BodyAndHelthy';
import Clothes from './AllTopic/Clothes';
import Weather from './AllTopic/Weather';
import Internet from './AllTopic/Internet';
import EtgahWeWazn from './AllTopic/EtgahWeWazn';

//
import NewTopic1 from './NewTopic1/NewTopic1';


import Ta7eyaaHome from './NewTopic1/Ta7eyaa/Ta7eyaaHome';
import Ta7eyaaIm from './NewTopic1/Ta7eyaa/Ta7eyaaIm';
import Ta7eyaaKalemat from './NewTopic1/Ta7eyaa/Ta7eyaaKalemat';
import Ta7eyaaWada3 from './NewTopic1/Ta7eyaa/Ta7eyaaWada3';
import Ta7eyaaMo7dsaa from './NewTopic1/Ta7eyaa/Ta7eyaaMo7dsaa';


import HausHome from './NewTopic1/Haus/HausHome';
import HausIm from './NewTopic1/Haus/HausIm';
import HausAsaas from './NewTopic1/Haus/HausAsaas';
import Haus from './NewTopic1/Haus/Haus';
import HausConversation from './NewTopic1/Haus/HausConversation';
import HausSentences from './NewTopic1/Haus/HausSentences';
import HausRooms from './NewTopic1/Haus/HausRooms';
import HausClean from './NewTopic1/Haus/HausClean';
import HausNaber from './NewTopic1/Haus/HausNaber';
import HausQuestion from './NewTopic1/Haus/HausQuestion';
import HausQuestion2 from './NewTopic1/Haus/HausQuestion2';

import FamilyHome from './NewTopic1/Family/FamilyHome';
import FamilyIm from './NewTopic1/Family/FamilyIm';
import Family from './NewTopic1/Family/Family';
import FamilySentences from './NewTopic1/Family/FamilySentences';
import FamilyConversation from './NewTopic1/Family/FamilyConversation';
import FamilyStory from './NewTopic1/Family/FamilyStory';
import FamilyWifeConversation from './NewTopic1/Family/FamilyWifeConversation';
import FamilyAboutConversation from './NewTopic1/Family/FamilyAboutConversation';
import FamilyMareg from './NewTopic1/Family/FamilyMareg';
import FamilyFriends from './NewTopic1/Family/FamilyFriends';
// import FamilyChild from './NewTopic1/Family/FamilyChild';
import FamilyCelebrations from './NewTopic1/Family/FamilyCelebrations';
import FamilyProblems from './NewTopic1/Family/FamilyProblems';
import FamilyQuestion from './NewTopic1/Family/FamilyQuestion';
import FamilyQuestion2 from './NewTopic1/Family/FamilyQuestion2';


import ChildHome from './NewTopic1/Child/ChildHome';
import ChildKalemat from './NewTopic1/Child/ChildKalemat';
import Child from './NewTopic1/Child/Child';
import ChildClothes from './NewTopic1/Child/ChildClothes';
import ChildSentences from './NewTopic1/Child/ChildSentences';
import ChildQuestion from './NewTopic1/Child/ChildQuestion';
import ChildMo7adsaa from './NewTopic1/Child/ChildMo7adsaa';


import FoodAndDrinkHome from './NewTopic1/FoodAndDrink/FoodAndDrinkHome';
import FoodAndDrinkIm from './NewTopic1/FoodAndDrink/FoodAndDrinkIm';
import FoodAndDrinkAf3aal from './NewTopic1/FoodAndDrink/FoodAndDrinkAf3aal';
import FoodAndDrinkSefat from './NewTopic1/FoodAndDrink/FoodAndDrinkSefat';
import FoodAndDrinkHangry from './NewTopic1/FoodAndDrink/FoodAndDrinkHangry';
import FoodAndDrinkFruit from './NewTopic1/FoodAndDrink/FoodAndDrinkFruit';
import FoodAndDrinkVegetables from './NewTopic1/FoodAndDrink/FoodAndDrinkVegetables';
import FoodAndDrinkFruitAndVeg from './NewTopic1/FoodAndDrink/FoodAndDrinkFruitAndVeg';
import FoodAndDrinkSentences from './NewTopic1/FoodAndDrink/FoodAndDrinkSentences';
import FoodAndDrinkMksarat from './NewTopic1/FoodAndDrink/FoodAndDrinkMksarat';
import FoodAndDrinkBokoloyat from './NewTopic1/FoodAndDrink/FoodAndDrinkBokoloyat';
import FoodAndDrinkM5bozat from './NewTopic1/FoodAndDrink/FoodAndDrinkM5bozat';
import FoodAndDrinkRooz from './NewTopic1/FoodAndDrink/FoodAndDrinkRooz';
import FoodAndDrinkGbna from './NewTopic1/FoodAndDrink/FoodAndDrinkGbna';
import FoodAndDrinkL7maa from './NewTopic1/FoodAndDrink/FoodAndDrinkL7maa';
import FoodAndDrinkFish from './NewTopic1/FoodAndDrink/FoodAndDrinkFish';
import FoodAndDrinkZayoot from './NewTopic1/FoodAndDrink/FoodAndDrinkZayoot';
import FoodAndDrink3sal from './NewTopic1/FoodAndDrink/FoodAndDrink3sal';
import FoodAndDrinkMshrobat from './NewTopic1/FoodAndDrink/FoodAndDrinkMshrobat';
import FoodAndDrinkQuestion from './NewTopic1/FoodAndDrink/FoodAndDrinkQuestion';
import FoodAndDrinkMo7dsaa from './NewTopic1/FoodAndDrink/FoodAndDrinkMo7dsaa';

import SuperMarktHome from './NewTopic1/SuperMarkt/SuperMarktHome';
import SuperMarkt from './NewTopic1/SuperMarkt/SuperMarkt';
import SuperMarktBuy from './NewTopic1/SuperMarkt/SuperMarktBuy';
import SuperMarktKascher from './NewTopic1/SuperMarkt/SuperMarktKascher';
import SuperMarktSentences from './NewTopic1/SuperMarkt/SuperMarktSentences';
import SuperMarktQuestion from './NewTopic1/SuperMarkt/SuperMarktQuestion';


import KitchenHome from './NewTopic1/Kitchen/KitchenHome';
import KitchenMatba5 from './NewTopic1/Kitchen/KitchenMatba5';
import KitchenAdawat from './NewTopic1/Kitchen/KitchenAdawat';
import KitchenAghezaa from './NewTopic1/Kitchen/KitchenAghezaa';
import KitchenMostalzamaat from './NewTopic1/Kitchen/KitchenMostalzamaat';
import KitchenQuestion from './NewTopic1/Kitchen/KitchenQuestion';
import KitchenMo7adsaa from './NewTopic1/Kitchen/KitchenMo7adsaa';



import RestaurantHome from './NewTopic1/Restaurant/RestaurantHome';
import RestaurantMat3am from './NewTopic1/Restaurant/RestaurantMat3am';
import RestaurantNezaam from './NewTopic1/Restaurant/RestaurantNezaam';
import RestaurantInside from './NewTopic1/Restaurant/RestaurantInside';
import RestaurantCaffee from './NewTopic1/Restaurant/RestaurantCaffee';
import RestaurantTalabaat from './NewTopic1/Restaurant/RestaurantTalabaat';
import RestaurantQuestion from './NewTopic1/Restaurant/RestaurantQuestion';
import RestaurantMo7dsaa from './NewTopic1/Restaurant/RestaurantMo7dsaa';



import CityAndTransportaHome from './NewTopic1/CityAndTransporta/CityAndTransportaHome';
import CityAndTransportaAf3al from './NewTopic1/CityAndTransporta/CityAndTransportaAf3al';
import CityAndTransportaMadena from './NewTopic1/CityAndTransporta/CityAndTransportaMadena';
import CityAndTransportaMabany from './NewTopic1/CityAndTransporta/CityAndTransportaMabany';
import CityAndTransportaMwasalat from './NewTopic1/CityAndTransporta/CityAndTransportaMwasalat';
import CityAndTransportaMror from './NewTopic1/CityAndTransporta/CityAndTransportaMror';
import CityAndTransporta7orof from './NewTopic1/CityAndTransporta/CityAndTransporta7orof';
import CityAndTransportaKarat from './NewTopic1/CityAndTransporta/CityAndTransportaKarat';
import CityAndTransportaTabe3a from './NewTopic1/CityAndTransporta/CityAndTransportaTabe3a';
import CityAndTransportaWe7dat from './NewTopic1/CityAndTransporta/CityAndTransportaWe7dat';
import CityAndTransportaMataar from './NewTopic1/CityAndTransporta/CityAndTransportaMataar';
import CityAndTransportaMetro from './NewTopic1/CityAndTransporta/CityAndTransportaMetro';
import CityAndTransporta7agz from './NewTopic1/CityAndTransporta/CityAndTransporta7agz';
import CityAndTransportaWasf from './NewTopic1/CityAndTransporta/CityAndTransportaWasf';
import CityAndTransportaMaschkelaa from './NewTopic1/CityAndTransporta/CityAndTransportaMaschkelaa';
import CityAndTransportaQuestion from './NewTopic1/CityAndTransporta/CityAndTransportaQuestion';
import CityAndTransportaMo7adsaa from './NewTopic1/CityAndTransporta/CityAndTransportaMo7adsaa';



import SafarWaSey7aHome from './NewTopic1/SafarWaSey7a/SafarWaSey7aHome';
import SafarWaSey7aAf3al from './NewTopic1/SafarWaSey7a/SafarWaSey7aAf3al';
import SafarWaSey7a from './NewTopic1/SafarWaSey7a/SafarWaSey7a';
import SafarWaSey7aRe7alat from './NewTopic1/SafarWaSey7a/SafarWaSey7aRe7alat';
import SafarWaSey7aFanadek from './NewTopic1/SafarWaSey7a/SafarWaSey7aFanadek';
import SafarWaSey7aMata3em from './NewTopic1/SafarWaSey7a/SafarWaSey7aMata3em';
import SafarWaSey7aTaks from './NewTopic1/SafarWaSey7a/SafarWaSey7aTaks';
import SafarWaSey7aTasawok from './NewTopic1/SafarWaSey7a/SafarWaSey7aTasawok';
import SafarWaSey7aSafar from './NewTopic1/SafarWaSey7a/SafarWaSey7aSafar';
import SafarWaSey7aMatar from './NewTopic1/SafarWaSey7a/SafarWaSey7aMatar';
import SafarWaSey7aFondok from './NewTopic1/SafarWaSey7a/SafarWaSey7aFondok';
import SafarWaSey7aRe7laa from './NewTopic1/SafarWaSey7a/SafarWaSey7aRe7laa';
import SafarWaSey7aTayaraan from './NewTopic1/SafarWaSey7a/SafarWaSey7aTayaraan';
import SafarWaSey7aAamaken from './NewTopic1/SafarWaSey7a/SafarWaSey7aAamaken';
import SafarWaSey7aAmaknSey7a from './NewTopic1/SafarWaSey7a/SafarWaSey7aAmaknSey7a';
import SafarWaSey7aTaa5eer from './NewTopic1/SafarWaSey7a/SafarWaSey7aTaa5eer';
import SafarWaSey7aAmaan from './NewTopic1/SafarWaSey7a/SafarWaSey7aAmaan';
import SafarWaSey7aQuestion from './NewTopic1/SafarWaSey7a/SafarWaSey7aQuestion';
import SafarWaSey7aMo7adsaa from './NewTopic1/SafarWaSey7a/SafarWaSey7aMo7adsaa';




//
import './style.css';
import './style2.css';

// Start A1
import A1 from './A1/A1';
import SwrA1 from './A1/SwrA1';
import SwrVerpA1 from './A1/SwrVerpA1';
import A1GermanQuestions from './A1/A1GermanQuestions';
import A1Sentences from './A1/A1Sentences';
import A1Story from './A1/A1Story';
// End A1

import A1SentencesNew from './A1Sentences/A1SentencesNew';
import A1Und from './A1Sentences/A1Und';
import A1Aber from './A1Sentences/A1Aber';
import A1Oder from './A1Sentences/A1Oder';
import A1Sondern from './A1Sentences/A1Sondern';
import A1Dass from './A1Sentences/A1Dass';
import A1Weil from './A1Sentences/A1Weil';
import A1Denn from './A1Sentences/A1Denn';
import A1Wenn from './A1Sentences/A1Wenn';
import A1Deshalb from './A1Sentences/A1Deshalb';
import A1Darum from './A1Sentences/A1Darum';
import A1Dann from './A1Sentences/A1Dann';
import A1Danach from './A1Sentences/A1Danach';
import A1Zuerst from './A1Sentences/A1Zuerst';
import A1Auch from './A1Sentences/A1Auch';
import A1Nur from './A1Sentences/A1Nur';
import A1Sogar from './A1Sentences/A1Sogar';
import A1Trotzdem from './A1Sentences/A1Trotzdem';



// Start A2
import A2 from './A2/A2';
import SwrA2 from './A2/SwrA2';
// End A2

import A2SentencesNew from './A2Sentences/A2SentencesNew';
import A2Weil from './A2Sentences/A2Weil';
import A2Deshalb from './A2Sentences/A2Deshalb';
import A2Trotzdem from './A2Sentences/A2Trotzdem';
import A2Bevor from './A2Sentences/A2Bevor';
import A2Falls from './A2Sentences/A2Falls';
import A2Ob from './A2Sentences/A2Ob';
import A2Nachdem from './A2Sentences/A2Nachdem';
import A2Seitdem from './A2Sentences/A2Seitdem';
import A2Sobald from './A2Sentences/A2Sobald';
import A2Bis from './A2Sentences/A2Bis';
import A2Solange from './A2Sentences/A2Solange';
import A2Als from './A2Sentences/A2Als';
import A2Damit from './A2Sentences/A2Damit';
import A2Während from './A2Sentences/A2Während';



// Start B1
import B1 from './B1/B1';
import SwrB1 from './B1/SwrB1';
// End B1

import B1SentencesNew from './B1Sentences/B1SentencesNew';
import B1Da from './B1Sentences/B1Da';
import B1Also  from './B1Sentences/B1Also';
import B1Doch  from './B1Sentences/B1Doch';
import B1Obwohl  from './B1Sentences/B1Obwohl';
import B1Während  from './B1Sentences/B1Während';
import B1Wegen  from './B1Sentences/B1Wegen';
import B1Trotz from './B1Sentences/B1Trotz';
import B1Nämlich from './B1Sentences/B1Nämlich';
import B1Sodass from './B1Sentences/B1Sodass';
import B1AuchWenn from './B1Sentences/B1AuchWenn';
import B1ZwarAber from './B1Sentences/B1ZwarAber';
import B1Jedoch from './B1Sentences/B1Jedoch';
import B1Dagegen from './B1Sentences/B1Dagegen';
import B1Allerdings from './B1Sentences/B1Allerdings';
import B1ImGegensatzZu from './B1Sentences/B1ImGegensatzZu';
import B1Dank from './B1Sentences/B1Dank';
import B1Daher from './B1Sentences/B1Daher';
import B1Deswegen from './B1Sentences/B1Deswegen';
import B1Darum from './B1Sentences/B1Darum';
import B1Aber from './B1Sentences/B1Aber';


// Start B2
import B2 from './B2/B2';
import SwrB2 from './B2/SwrB2';
// End B2

// Start C1
import C1 from './C1/C1';
import SwrC1 from './C1/SwrC1';
// End C1

// Start Aus
import GermanJobsTable from './Aus/GermanJobsTable';
// End Aus

// Start Aus
import LoveLife from './LoveLife/LoveLife';
// End Aus

// Start Tamreed
import Tamreed from './Tamreed/Tamreed';
import Tamreed2 from './Tamreed/Tamreed2';
import Tamreed3 from './Tamreed/Tamreed3';
import Tamreed4 from './Tamreed/Tamreed4';
import Tamreed5 from './Tamreed/Tamreed5';
import Tamreed6 from './Tamreed/Tamreed6';
import Tamreed7 from './Tamreed/Tamreed7';
import Tamreed8 from './Tamreed/Tamreed8';
import Tamreed9 from './Tamreed/Tamreed9';
import Tamreed10 from './Tamreed/Tamreed10';
import Tamreed11 from './Tamreed/Tamreed11';
// End Tamreed

export const safeSpeak = (text, lang = 'de-DE') => {
  try {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang;
      utterance.onerror = (e) => {};
      window.speechSynthesis.speak(utterance);
    }
  } catch (error) {}
};

function EmptyPage() {
  const navigate = useNavigate();
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      textAlign: 'center', padding: '40px 20px', gap: '15px', color: 'var(--text-color, inherit)',
      fontFamily: "var(--app-font, 'Cairo', 'Courgette', sans-serif)", WebkitTextSizeAdjust: '100%'
    }}>
      <h2 style={{ fontSize: '18px', fontWeight: 'bold' }}>الصفحة فاضية، اذهب إلى صفحة أخرى</h2>
      <button
        onClick={() => navigate('/')}
        style={{
          cursor: 'pointer', padding: '8px 16px', border: '1px solid var(--card-border, rgba(128,128,128,0.4))',
          background: 'var(--card-bg, transparent)', color: 'var(--text-color, inherit)', fontSize: '14px',
          fontWeight: 'bold', borderRadius: '8px', fontFamily: "var(--app-font, 'Cairo', 'Courgette', sans-serif)"
        }}
      >
        العودة للرئيسية 🏠
      </button>
    </div>
  );
}

function BackButton() {
  const navigate = useNavigate();
  const location = useLocation();

  if (location.pathname === '/') return null;

  return (
    <button onClick={() => navigate(-1)} className="nav-link-item" title="الرجوع للوراء" style={{
      cursor: 'pointer', padding: '8px 16px', height: '38px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', border: '1px solid var(--card-border, rgba(128,128,128,0.4))', background: 'var(--card-bg, transparent)', color: 'var(--text-color, inherit)', fontSize: '14px', fontWeight: 'bold', width: 'auto', margin: 0,
      fontFamily: "var(--app-font, 'Cairo', 'Courgette', sans-serif)"
    }}>
      <span>رجوع</span>
      <span>⬅️</span>
    </button>
  );
}

function HomeButton() {
  const navigate = useNavigate();
  const location = useLocation();

  if (location.pathname === '/') return null;

  return (
    <button onClick={() => navigate('/')} className="nav-link-item" title="القائمة الرئيسية" style={{
      cursor: 'pointer', padding: '8px 16px', height: '38px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', border: '1px solid var(--card-border, rgba(128,128,128,0.4))', background: 'var(--card-bg, transparent)', color: 'var(--text-color, inherit)', fontSize: '14px', fontWeight: 'bold', width: 'auto', margin: 0,
      fontFamily: "var(--app-font, 'Cairo', 'Courgette', sans-serif)"
    }}>
      <span>الرئيسية</span>
      <span>🏠</span>
    </button>
  );
}

function App() {
  const location = useLocation();
  const [showSplash, setShowSplash] = useState(true);
  const [isSpecialTime, setIsSpecialTime] = useState(false);
  const videoRef = useRef(null);

  const [fontMode, setFontMode] = useState(() => {
    const savedFont = localStorage.getItem('appFont');
    if (savedFont === 'current' || savedFont === 'cairo') {
      return savedFont;
    }
    localStorage.setItem('appFont', 'cairo');
    return 'cairo';
  });

  const activeFontFamily = fontMode === 'cairo'
    ? "'Cairo', sans-serif"
    : "'Courgette', cursive, sans-serif";

  useEffect(() => {
    localStorage.setItem('appFont', fontMode);
    document.documentElement.style.setProperty('--app-font', activeFontFamily);
    document.body.style.fontFamily = activeFontFamily;
  }, [fontMode, activeFontFamily]);

  const toggleFontMode = () => {
    setFontMode((prev) => (prev === 'cairo' ? 'current' : 'cairo'));
  };

  // تشغيل آخر ثانية فقط (من الثانية 4 إلى 5)
  const playLastOneSecond = () => {
    if (videoRef.current) {
      videoRef.current.muted = false;  // تشغيل الصوت
      videoRef.current.volume = 1.0;   // أعلى صوت
      videoRef.current.currentTime = 4; // البدء من الثانية الرابعة (آخر ثانية في الفيديو)
      videoRef.current.load();

      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          console.log("Playback error:", error);
        });
      }
    }
  };

  useEffect(() => {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const totalMinutes = hours * 60 + minutes;

    const special = totalMinutes >= 0 && totalMinutes <= 390;
    setIsSpecialTime(special);

    const splashDuration = special ? 5000 : 3000;

    const timer = setTimeout(() => {
      setShowSplash(false);
    }, splashDuration);
    return () => clearTimeout(timer);
  }, []);

  const [themeLevel, setThemeLevel] = useState(() => {
    const saved = localStorage.getItem('themeLevel');
    if (saved !== null) {
      const parsed = parseInt(saved, 10);
      return (parsed === 0 || parsed === 1) ? parsed : 0;
    }
    return 0;
  });

  const [isChildMode, setIsChildMode] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const pressTimerRef = useRef(null);
  const isLongPressRef = useRef(false);

  useEffect(() => {
    localStorage.setItem('themeLevel', themeLevel);
    document.documentElement.setAttribute('data-theme', themeLevel === 1 ? 'light' : 'dark');
  }, [themeLevel]);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY >= 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePressStart = () => {
    isLongPressRef.current = false;
    pressTimerRef.current = setTimeout(() => {
      isLongPressRef.current = true;
      scrollToTop();
    }, 1000);
  };

  const handlePressEnd = () => {
    if (pressTimerRef.current) {
      clearTimeout(pressTimerRef.current);
      pressTimerRef.current = null;
    }
  };

  const handleScrollButtonClick = () => {
    if (!isLongPressRef.current) {
      scrollToTop();
      playLastOneSecond(); // تشغيل آخر ثانية فقط عند الضغط
    }
  };

  useEffect(() => {
    let fruitInterval;
    const fruits = ["🍎", "🍏", "🍊", "🍋", "🍌", "🍉", "🍇", "🍓", "🍒", "🍑", "🍍", "🥭", "🥝"];

    if (isChildMode) {
      fruitInterval = setInterval(() => {
        const f = document.createElement("div");
        f.className = "fruit-drop";
        f.innerText = fruits[Math.floor(Math.random() * fruits.length)];
        f.style.left = Math.random() * 100 + "vw";
        const dur = Math.random() * 2 + 3;
        f.style.setProperty("--duration", dur + "s");
        document.body.appendChild(f);
        setTimeout(() => f.remove(), dur * 1000);
      }, 500);
    }

    return () => {
      if (fruitInterval) clearInterval(fruitInterval);
    };
  }, [isChildMode]);

  const cycleTheme = () => setThemeLevel((prev) => (prev === 0 ? 1 : 0));
  const toggleChildMode = () => setIsChildMode(!isChildMode);

  const themeIcons = ['🌙', '☀️'];
  const themeTitles = ['الوضع الكحلي', 'الوضع الساطع'];

  return (
    <div className={`app-container ${isChildMode ? 'child-mode-active' : ''}`} style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start',
      minHeight: '100vh', width: '100%', boxSizing: 'border-box', padding: '12px 10px 16px 10px',
      fontFamily: activeFontFamily, WebkitTextSizeAdjust: '100%', textSizeAdjust: '100%'
    }}>

      {/* عنصر الفيديو (يتم إيقافه فوراً بمجرد وصوله إلى الثانية الخامسة ليعمل آخر ثانية واحدة فقط) */}
      <video
        ref={videoRef}
        src={process.env.PUBLIC_URL + "/222.mp4"}
        style={{ display: 'none' }}
        preload="auto"
        playsInline
        onTimeUpdate={() => {
          if (videoRef.current && videoRef.current.currentTime >= 5) {
            videoRef.current.pause();
          }
        }}
      />

      {showSplash && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
          backgroundColor: 'rgba(3, 7, 18, 0.95)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)',
          display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 999999,
          animation: 'fadeIn 0.5s ease'
        }}>
          <div style={{
            background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)', color: '#ffffff',
            padding: '25px 30px', borderRadius: '24px', textAlign: 'center',
            boxShadow: '0 20px 50px rgba(56, 189, 248, 0.4)', border: '2px solid rgba(56, 189, 248, 0.6)',
            display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
            gap: '15px', width: '90%', maxWidth: '400px', boxSizing: 'border-box'
          }}>
            <img src="https://meshloeay.github.io/Your-Age/My-img/5.png" alt="Decoration" style={{ width: '40px', height: '40px', objectFit: 'contain', filter: 'drop-shadow(0 0 10px rgba(56,189,248,0.7))', flexShrink: 0 }} />
            <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#38bdf8', letterSpacing: '0.5px', whiteSpace: 'nowrap', fontFamily: "'Cairo', sans-serif" }}>
              صلى على محمد
              <br/>
              ❤️ متنساش ❤️ تدعيلى ❤️
              {isSpecialTime && (
                <>
                  <br/>
                  و متنساش تصلى الفجر
                  <br/>
                  و قيام الليل
                </>
              )}
            </span>
            <img src="https://meshloeay.github.io/Your-Age/My-img/5.png" alt="Decoration" style={{ width: '40px', height: '40px', objectFit: 'contain', filter: 'drop-shadow(0 0 10px rgba(56,189,248,0.7))', flexShrink: 0 }} />
          </div>
        </div>
      )}

      <div className="top-right-tools" style={{
        position: 'relative', width: '100%', maxWidth: '540px', display: 'flex', direction: 'ltr',
        justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', zIndex: 10
      }}>
        <div style={{ display: 'flex', alignItems: 'center', direction: 'rtl' }}>
          {location.pathname === '/' ? (
            <button
              id="fontToggle"
              onClick={toggleFontMode}
              className="nav-link-item"
              title={fontMode === 'cairo' ? 'خط : رايق' : 'خط : مدلع'}
              style={{
                cursor: 'pointer',
                padding: '8px 14px',
                height: '38px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                border: '1px solid var(--card-border, rgba(128,128,128,0.4))',
                background: 'var(--card-bg, transparent)',
                color: 'var(--text-color, inherit)',
                fontSize: '13px',
                fontWeight: 'bold',
                width: 'auto',
                margin: 0,
                fontFamily: activeFontFamily
              }}
            >
              <span>{fontMode === 'cairo' ? 'خط : رايق ' : 'خط : مدلع'}</span>
            </button>
          ) : (
            <BackButton />
          )}
        </div>

        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', direction: 'rtl' }}>
          <HomeButton />
          <button id="themeToggle" onClick={cycleTheme} className="tool-icon-btn" title={themeTitles[themeLevel]} style={{
            cursor: 'pointer', width: '38px', height: '38px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', border: '1px solid rgba(128,128,128,0.4)', background: 'transparent', fontSize: '16px',
            fontFamily: activeFontFamily
          }}>
            {themeIcons[themeLevel]}
          </button>
          <button id="childModeToggle" onClick={toggleChildMode} className="tool-icon-btn" title="وضع الأطفال" style={{
            cursor: 'pointer', width: '38px', height: '38px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', border: '1px solid rgba(128,128,128,0.4)', background: 'transparent', fontSize: '16px',
            fontFamily: activeFontFamily
          }}>
            <span id="modeEmoji">{isChildMode ? '🧔🏻' : '👶🏻'}</span>
          </button>
        </div>
      </div>

      <Routes>
        <Route path="/" element={
          <>
            <header style={{
              textAlign: 'center',
              marginBottom: '20px',
              width: '100%',
              maxWidth: '540px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                <span style={{ fontSize: '28px', filter: 'drop-shadow(0 2px 8px rgba(251, 191, 36, 0.6))' }}>👑</span>
                <h1 style={{
                  margin: 0,
                  fontSize: '32px',
                  fontWeight: '700',
                  letterSpacing: '1px',
                  background: 'linear-gradient(135deg, #f838c8 0%, #818cf8 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  fontFamily: activeFontFamily
                }}>
                  الرايق
                </h1>
                <span style={{ fontSize: '28px', filter: 'drop-shadow(0 2px 8px rgba(251, 191, 36, 0.6))' }}>👑</span>
              </div>
              <h2 style={{
                margin: '6px 0 0 0',
                fontSize: '22px',
                fontWeight: '600',
                color: 'var(--text-color, inherit)',
                opacity: 0.85,
                fontFamily: activeFontFamily
              }}>
                الموقع الرايق للناس الرايقه
              </h2>

              <div style={{ marginTop: '20px', width: '90%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <h3 style={{ margin: '0 0 12px 0', fontSize: '18px', fontWeight: 'bold', color: 'var(--text-color, inherit)', fontFamily: activeFontFamily }}>
                  للتواصل معي
                </h3>
                <div style={{ display: 'flex', width: '100%', gap: '12px', justifyContent: 'center', boxSizing: 'border-box' }}>
                  <a
                    href="https://wa.me/201003412932"
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      flex: 1,
                      position: 'relative',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '8px',
                      borderRadius: '25px 0px 25px 0px',
                      border: '1px solid #22c55e',
                      backgroundColor: '#15803d',
                      color: '#ffffff',
                      fontWeight: 'bold',
                      fontSize: '18px',
                      textDecoration: 'none',
                      boxShadow: '0 4px 10px rgba(34, 197, 94, 0.3)',
                      fontFamily: activeFontFamily
                    }}
                  >
                    <span style={{ width: '100%', textAlign: 'center', marginLeft: '10%' }}>واتساب</span>
                    <img
                      src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
                      alt="WhatsApp"
                      style={{ position: 'absolute', left: '16px', width: '22px', height: '22px' }}
                    />
                  </a>

                  <a
                    href="https://www.facebook.com/qursan.loeay/"
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      flex: 1,
                      position: 'relative',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '8px',
                      borderRadius: '0px 25px 0px 25px',
                      border: '1px solid #60a5fa',
                      backgroundColor: '#bae6fd',
                      color: '#0369a1',
                      fontWeight: 'bold',
                      fontSize: '18px',
                      textDecoration: 'none',
                      boxShadow: '0 4px 10px rgba(56, 189, 248, 0.3)',
                      fontFamily: activeFontFamily
                    }}
                  >
                    <img
                      src="https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_(2019).png"
                      alt="Facebook"
                      style={{ position: 'absolute', right: '16px', width: '22px', height: '22px' }}
                    />
                    <span style={{ width: '100%', textAlign: 'center', marginRight: '10%' }}>فيسبوك</span>
                  </a>
                </div>
              </div>

              <div style={{ marginTop: '20px', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <h4 style={{ margin: '0 0 10px 0', fontSize: '18px', fontWeight: 'bold', color: 'var(--text-color, inherit)', lineHeight: '1.6', fontFamily: activeFontFamily }}>
                قناه الواتس معموله عشان لو ضفنا حاجه فى الموقع انت تعرف
                <br/>
                اشترك بالقناه
                <br/>
                من الزرار البمبه 😍😍
                </h4>
                <a
                  href="https://whatsapp.com/channel/0029VbE7UOpDp2Q0tNDSzy18"
                  target="_blank"
                  rel="noreferrer"
                  className="nav-link-item"
                  style={{
                    width: "50%",
                    textAlign: "center",
                    fontFamily: activeFontFamily,
                    textDecoration: "none",
                    display: "block",
                    boxSizing: "border-box",
                    backgroundColor: "rgb(255, 40, 147)",
                    color: "rgb(255, 255, 255)",
                    borderColor: "rgb(244, 114, 182)",
                    borderRadius: "35px 6px",
                    padding: "8px",
                  }}
                >
                  قناة الواتس
                </a>
              </div>
            </header>

            <div className="main-center-wrapper" style={{
              width: '90%', maxWidth: '540px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center'
            }}>
              <nav className="nav-links-container" style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <h2 style={{fontFamily:'Courgette'}}>Welcome To My World</h2>
                <Link
                  to="/LoveLife"
                  className="nav-link-item glowing-red-btn"
                  style={{
                    // backgroundColor: 'rgb(255, 40, 147)',
                    color: '#ffffff',
                    borderColor: "rgb(255, 40, 147)",
                    textAlign: 'center',
                    padding: '10px',
                    fontWeight: 'bold',
                    fontFamily: activeFontFamily,
                    boxShadow: '0 0 15px rgb(255, 40, 147)  , 0 0 25px rgba(246, 246, 246, 0.6)',
                    animation: 'glowAnimation 1.5s infinite alternate',
                    marginBottom:"30px"
                  }}
                >
                  🤍 لعبه احسب عمرك 🤍
                </Link>
                {[
                  { to: "/alphabet", label: "الحروف" },
                  { to: "/colors", label: "الألوان" },
                  { to: "/numbers", label: "الأرقام" },
                  { to: "/days", label: "أيام الأسبوع" },
                  { to: "/Monate", label: "أسماء الشهور وفصول السنه" },
                  { to: "/ReverseWords", label: "الكلمه و عكسها A1 - C2" },
                  { to: "/Animals", label: "الحيوانات و الحشرات" },
                  { to: "/FruitAndVegetables", label: "الفاكهه و الخضراوات" },
                  { to: "/Matba5", label: "المطبخ" },
                  // { to: "/Tawapel", label: "البهارات و التوابل و السوائل" },
                  { to: "/Talagaa", label: "دلع كرشك - التلاجه" },
                  { to: "/M5bozat", label: "المخبوزات" },
                  // { to: "/TypeOfMeat", label: "انواع اللحوم" },
                  { to: "/TypeOfFish", label: "انواع الاسماك" },
                  { to: "/Hamam", label: "الحمام و مستلزماته" },
                  { to: "/Mdrassa", label: "المدرسه و شنطه المدرسه و الانشطه" },
                  { to: "/Malapes", label: "الملابس" },
                  { to: "/Country", label: 'أسماء الدول' },
                  { to: "/Uhr", label: 'الساعه' },
                  { to: "/Music", label: 'التعلم بالاغانى' },
                  { to: "/Shahd", label: 'تعلم من خلال قطعه' },
                ].map((item, index) => (
                  <Link key={index} to={item.to} className="nav-link-item" style={{ fontFamily: activeFontFamily }}>
                    {item.label}
                  </Link>
                ))}
                 <Link
                  to="/GermanVerbsApp"
                  className="nav-link-item glowing-red-btn"
                  style={{
                    // backgroundColor: 'rgb(255, 40, 147)',
                    color: '#ffffff',
                    borderColor: "rgb(255, 40, 147)",
                    textAlign: 'center',
                    padding: '10px',
                    fontWeight: 'bold',
                    fontFamily: activeFontFamily,
                    boxShadow: '0 0 15px rgb(255, 40, 147)  , 0 0 25px rgba(0, 213, 255, 0.6)',
                    animation: 'glowAnimation 1.5s infinite alternate',
                  }}
                >
                  أهم الافعال و تصريفاتها
                </Link>
                 <Link
                  to="/Similar"
                  className="nav-link-item glowing-red-btn"
                  style={{
                    // backgroundColor: 'rgb(255, 40, 147)',
                    color: '#ffffff',
                    textAlign: 'center',
                    padding: '10px',
                    fontWeight: 'bold',
                    fontFamily: activeFontFamily,
                    borderColor: "rgb(255, 40, 147)",
                    boxShadow: '0 0 15px rgb(255, 40, 147)  , 0 0 25px rgba(0, 213, 255, 0.6)',
                    animation: 'glowAnimation 1.5s infinite alternate',
                  }}
                >
                  كلمه واحده و المعنى مختلف
                </Link>
                 <Link
                  to="/WFragen"
                  className="nav-link-item glowing-red-btn"
                  style={{
                    // backgroundColor: 'rgb(255, 40, 147)',
                    color: '#ffffff',
                    borderColor: "rgb(255, 40, 147)",
                    textAlign: 'center',
                    padding: '10px',
                    fontWeight: 'bold',
                    fontFamily: activeFontFamily,
                    boxShadow: '0 0 15px rgb(255, 40, 147)  , 0 0 25px rgba(0, 213, 255, 0.6)',
                    animation: 'glowAnimation 1.5s infinite alternate',
                  }}
                >
                  W - Fragen
                </Link>
                 <Link
                  to="/DerWords"
                  className="nav-link-item glowing-red-btn"
                  style={{
                    // backgroundColor: 'rgb(255, 40, 147)',
                    color: '#ffffff',
                    textAlign: 'center',
                    padding: '10px',
                    fontWeight: 'bold',
                    fontFamily: activeFontFamily,
                    borderColor: "rgb(255, 40, 147)",
                    boxShadow: '0 0 15px rgb(255, 40, 147)  , 0 0 25px rgba(0, 213, 255, 0.6)',
                    animation: 'glowAnimation 1.5s infinite alternate',
                  }}
                >
                  كلمات - جمل <span style={{color:" rgb(0, 213, 255)",}}>Der</span>
                </Link>
                 <Link
                  to="/EndDer"
                  className="nav-link-item glowing-red-btn"
                  style={{
                    // backgroundColor: 'rgb(255, 40, 147)',
                    color: '#ffffff',
                    textAlign: 'center',
                    padding: '10px',
                    fontWeight: 'bold',
                    fontFamily: activeFontFamily,
                    borderColor: "rgb(255, 40, 147)",
                    boxShadow: '0 0 15px rgb(255, 40, 147)  , 0 0 25px rgba(0, 213, 255, 0.6)',
                    animation: 'glowAnimation 1.5s infinite alternate',
                  }}
                >
                  النهايات المختلفه ل اداه <span style={{color:" rgb(0, 213, 255)",}}>Der</span>
                </Link>

                 <Link
                  to="/DasWords"
                  className="nav-link-item glowing-red-btn"
                  style={{
                    // backgroundColor: 'rgb(255, 40, 147)',
                    color: '#ffffff',
                    borderColor: "rgb(255, 40, 147)",
                    textAlign: 'center',
                    padding: '10px',
                    fontWeight: 'bold',
                    fontFamily: activeFontFamily,
                    boxShadow: '0 0 15px rgb(255, 40, 147)  , 0 0 25px rgba(0, 213, 255, 0.6)',
                    animation: 'glowAnimation 1.5s infinite alternate',
                  }}
                >
                  كلمات - جمل <span style={{color:" rgb(77, 255, 0)",}}>Das</span>
                </Link>
                 <Link
                  to="/EndDas"
                  className="nav-link-item glowing-red-btn"
                  style={{
                    // backgroundColor: 'rgb(255, 40, 147)',
                    color: '#ffffff',
                    borderColor: "rgb(255, 40, 147)",
                    textAlign: 'center',
                    padding: '10px',
                    fontWeight: 'bold',
                    fontFamily: activeFontFamily,
                    boxShadow: '0 0 15px rgb(255, 40, 147)  , 0 0 25px rgba(0, 213, 255, 0.6)',
                    animation: 'glowAnimation 1.5s infinite alternate',
                  }}
                >
                  النهايات المختلفه ل اداه <span style={{color:" rgb(77, 255, 0)",}}>Das</span>
                </Link>

                 <Link
                  to="/DieWords"
                  className="nav-link-item glowing-red-btn"
                  style={{
                    // backgroundColor: 'rgb(255, 40, 147)',
                    color: '#ffffff',
                    borderColor: "rgb(255, 40, 147)",
                    textAlign: 'center',
                    padding: '10px',
                    fontWeight: 'bold',
                    fontFamily: activeFontFamily,
                    boxShadow: '0 0 15px rgb(255, 40, 147)  , 0 0 25px rgba(0, 213, 255, 0.6)',
                    animation: 'glowAnimation 1.5s infinite alternate',
                  }}
                >
                  كلمات - جمل <span style={{color:" rgb(255, 0, 157)",}}>Die</span>
                </Link>
                 <Link
                  to="/EndDie"
                  className="nav-link-item glowing-red-btn"
                  style={{
                    // backgroundColor: 'rgb(255, 40, 147)',
                    color: '#ffffff',
                    borderColor: "rgb(255, 40, 147)",
                    textAlign: 'center',
                    padding: '10px',
                    fontWeight: 'bold',
                    fontFamily: activeFontFamily,
                    boxShadow: '0 0 15px rgb(255, 40, 147)  , 0 0 25px rgba(0, 213, 255, 0.6)',
                    animation: 'glowAnimation 1.5s infinite alternate',
                  }}
                >
                  النهايات المختلفه ل اداه <span style={{color:" rgb(255, 0, 157)",}}>Die</span>
                </Link>


                 <Link
                  to="/Akkusativ"
                  className="nav-link-item glowing-red-btn"
                  style={{
                    // backgroundColor: 'rgb(255, 40, 147)',
                    color: '#ffffff',
                    borderColor: "rgb(255, 40, 147)",
                    textAlign: 'center',
                    padding: '10px',
                    fontWeight: 'bold',
                    fontFamily: activeFontFamily,
                    boxShadow: '0 0 15px rgb(255, 40, 147)  , 0 0 25px rgba(0, 213, 255, 0.6)',
                    animation: 'glowAnimation 1.5s infinite alternate',
                  }}
                >
                  كل ما يخص <span style={{color:" rgb(255, 208, 0)",}}>Akkusativ</span>
                </Link>
                 <Link
                  to="/Dativ"
                  className="nav-link-item glowing-red-btn"
                  style={{
                    // backgroundColor: 'rgb(255, 40, 147)',
                    color: '#ffffff',
                    borderColor: "rgb(255, 40, 147)",
                    textAlign: 'center',
                    padding: '10px',
                    fontWeight: 'bold',
                    fontFamily: activeFontFamily,
                    boxShadow: '0 0 15px rgb(255, 40, 147)  , 0 0 25px rgba(0, 213, 255, 0.6)',
                    animation: 'glowAnimation 1.5s infinite alternate',
                  }}
                >
                  كل ما يخص <span style={{color:" rgb(255, 115, 0)",}}>Dativ</span>
                </Link>

                 <Link
                  to="/A1Sentences"
                  className="nav-link-item glowing-red-btn"
                  style={{
                    backgroundColor: 'rgb(198, 198, 198)',
                    color: '#2a2a2a',
                    borderColor: "rgb(255, 40, 147)",
                    textAlign: 'center',
                    padding: '10px',
                    fontWeight: 'bold',
                    fontFamily: activeFontFamily,
                    boxShadow: '0 0 15px rgb(255, 40, 147)  , 0 0 25px rgba(0, 213, 255, 0.6)',
                    animation: 'glowAnimation 1.5s infinite alternate',
                  }}
                >
                   جمل ادوات ربط <span style={{color:" rgb(255, 115, 0)",}}>A1</span>
                </Link>
                 <Link
                  to="/A2Sentences"
                  className="nav-link-item glowing-red-btn"
                  style={{
                    backgroundColor: 'rgb(198, 198, 198)',
                    color: '#2a2a2a',
                    borderColor: "rgb(255, 40, 147)",
                    textAlign: 'center',
                    padding: '10px',
                    fontWeight: 'bold',
                    fontFamily: activeFontFamily,
                    boxShadow: '0 0 15px rgb(255, 40, 147)  , 0 0 25px rgba(0, 213, 255, 0.6)',
                    animation: 'glowAnimation 1.5s infinite alternate',
                  }}
                >
                 جمل ادوات ربط <span style={{color:" rgb(255, 115, 0)",}}>A2</span>
                </Link>
                 <Link
                  to="/B1Sentences"
                  className="nav-link-item glowing-red-btn"
                  style={{
                    backgroundColor: 'rgb(198, 198, 198)',
                    color: '#2a2a2a',
                    borderColor: "rgb(255, 40, 147)",
                    textAlign: 'center',
                    padding: '10px',
                    fontWeight: 'bold',
                    fontFamily: activeFontFamily,
                    boxShadow: '0 0 15px rgb(255, 40, 147)  , 0 0 25px rgba(0, 213, 255, 0.6)',
                    animation: 'glowAnimation 1.5s infinite alternate',
                  }}
                >
                  جمل ادوات ربط <span style={{color:" rgb(255, 115, 0)",}}>B1</span>
                </Link>
                 {/* <Link
                  to="/B2Sentences"
                  className="nav-link-item glowing-red-btn"
                  style={{
                    backgroundColor: 'rgb(198, 198, 198)',
                    color: '#2a2a2a',
                    borderColor: "rgb(255, 40, 147)",
                    textAlign: 'center',
                    padding: '10px',
                    fontWeight: 'bold',
                    fontFamily: "'Cairo', 'Courgette', sans-serif",
                    boxShadow: '0 0 15px rgb(255, 40, 147)  , 0 0 25px rgba(0, 213, 255, 0.6)',
                    animation: 'glowAnimation 1.5s infinite alternate',
                  }}
                >
                 جمل ادوات ربط <span style={{color:" rgb(255, 115, 0)",}}>B2</span>
                </Link> */}
                 {/* <Link
                  to="/C1Sentences"
                  className="nav-link-item glowing-red-btn"
                  style={{
                    backgroundColor: 'rgb(198, 198, 198)',
                    color: '#2a2a2a',
                    borderColor: "rgb(255, 40, 147)",
                    textAlign: 'center',
                    padding: '10px',
                    fontWeight: 'bold',
                    fontFamily: "'Cairo', 'Courgette', sans-serif",
                    boxShadow: '0 0 15px rgb(255, 40, 147)  , 0 0 25px rgba(0, 213, 255, 0.6)',
                    animation: 'glowAnimation 1.5s infinite alternate',
                  }}
                >
                  جمل ادوات ربط <span style={{color:" rgb(255, 115, 0)",}}>C1</span>
                </Link> */}
                 {/* <Link
                  to="/C2Sentences"
                  className="nav-link-item glowing-red-btn"
                  style={{
                    backgroundColor: 'rgb(198, 198, 198)',
                    color: '#2a2a2a',
                    borderColor: "rgb(255, 40, 147)",
                    textAlign: 'center',
                    padding: '10px',
                    fontWeight: 'bold',
                    fontFamily: "'Cairo', 'Courgette', sans-serif",
                    boxShadow: '0 0 15px rgb(255, 40, 147)  , 0 0 25px rgba(0, 213, 255, 0.6)',
                    animation: 'glowAnimation 1.5s infinite alternate',
                  }}
                >
                  جمل ادوات ربط <span style={{color:" rgb(255, 115, 0)",}}>C2</span>
                </Link> */}

                <Link
                  to="/Sentences100FromLife"
                  className="nav-link-item glowing-red-btn"
                  style={{
                    backgroundColor: 'rgba(123, 0, 0, 0.86)',
                    color: '#ffffff',
                    borderColor: 'rgb(123, 0, 0)',
                    textAlign: 'center',
                    padding: '10px',
                    fontWeight: 'bold',
                    fontFamily: activeFontFamily,
                    boxShadow: '0 0 15px rgb(123, 0, 0)  , 0 0 25px rgba(246, 246, 246, 0.6)',
                    animation: 'glowAnimation 1.5s infinite alternate'
                  }}
                >
                  اهم 100 جمله روتينيه يوميه
                </Link>
                <Link
                  to="/SentencesFromLife"
                  className="nav-link-item glowing-red-btn"
                  style={{
                    backgroundColor: 'rgba(239, 68, 228, 0.8)',
                    color: '#ffffff',
                    borderColor: 'rgba(239, 68, 228, 0.8)',
                    textAlign: 'center',
                    padding: '10px',
                    fontWeight: 'bold',
                    fontFamily: activeFontFamily,
                    boxShadow: '0 0 15px rgba(239, 68, 228, 0.8)  , 0 0 25px rgba(246, 246, 246, 0.6)',
                    animation: 'glowAnimation 1.5s infinite alternate'
                  }}
                >
                  تعبيرات من الحياه اليوميه - 24 موضوع
                </Link>
                <Link
                  to="/AllTopic"
                  className="nav-link-item glowing-red-btn"
                  style={{
                    backgroundColor: '#278b00',
                    color: '#ffffff',
                    borderColor: '#278b00',
                    textAlign: 'center',
                    padding: '10px',
                    fontWeight: 'bold',
                    fontFamily: activeFontFamily,
                    boxShadow: '0 0 15px rgba(105, 239, 68, 0.8), 0 0 25px rgba(246, 246, 246, 0.6)',
                    animation: 'glowAnimation 1.5s infinite alternate'
                  }}
                >
                  بنك الكلمات - 18 موضوع
                </Link>
                <Link
                  to="/NewTopic1"
                  className="nav-link-item glowing-red-btn"
                  style={{
                    backgroundColor: '#ff8000',
                    color: '#ffffff',
                    borderColor: '#ff8000',
                    textAlign: 'center',
                    padding: '10px',
                    fontWeight: 'bold',
                    fontFamily: activeFontFamily,
                    boxShadow: '0 0 15px rgba(255, 140, 0, 0.8), 0 0 25px rgba(246, 246, 246, 0.6)',
                    animation: 'glowAnimation 1.5s infinite alternate'
                  }}
                >
                 بنك المواضيع - 10 موضوعات
                </Link>

                {[
                  { to: "/lektion3", label: "الأسئلة التعريفية (Vorstellung)" },
                  // { to: "/life-sentences", label: "الجمل الحياتية" },
                  { to: "/grad4", label: "الصف الرابع الابتدائي" },
                  { to: "/grad5", label: "الصف الخامس الابتدائي" },
                  { to: "/grad6", label: "الصف السادس الابتدائي" },
                  { to: "/preparatory", label: "إعدادي" },
                  { to: "/secondary", label: "ثانوي" },
                  { to: "/A1", label: "المستوى A1" },
                  { to: "/a2", label: "المستوى A2" },
                  { to: "/b1", label: "المستوى B1" },
                  { to: "/b2", label: "المستوى B2" },
                  { to: "/c1", label: "المستوى C1" },
                  { to: "/c2", label: "المستوى C2" }
                ].map((item, index) => (
                  <Link key={index} to={item.to} className="nav-link-item" style={{ fontFamily: activeFontFamily }}>
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="contact-section-bottom" style={{
              marginTop: '20px', maxWidth: '540px', display: 'flex', zIndex: 5, boxSizing: 'border-box', scale: 1.3,
            }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: '10px', width: "175px", marginTop: '20px',
                background: 'rgba(0, 0, 0, 0.4)', padding: '10px 16px', borderRadius: '20px 6px 20px 6px', backdropFilter: 'blur(5px)'
              }}>
                <div className="contact-title" style={{ color: '#fff', fontSize: '11px', textAlign: 'right', width: '100%', fontWeight: 'bold', fontFamily: activeFontFamily }}>للتواصل معي</div>
                <div className="social-row" style={{ display: 'flex', gap: '6px', justifyContent: 'center', width: '100%', scale: 1.3 }}>
                  <a href="https://wa.me/201003412932" className="social-link whatsapp-bg" target="_blank" rel="noreferrer" style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%' }}>
                    <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" style={{ width: '14px', height: '14px' }} />
                  </a>
                  <a href="https://www.facebook.com/qursan.loeay/" className="social-link facebook-bg" target="_blank" rel="noreferrer" style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%' }}>
                    <img src="https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_(2019).png" alt="Facebook" style={{ width: '14px', height: '14px' }} />
                  </a>
                </div>
              </div>
            </div>

            <div style={{
              marginTop: '20px', width: '90%', maxWidth: '540px', display: 'flex',
              flexDirection: 'column', alignItems: 'center', gap: '15px', textAlign: 'center'
            }}>
              <h1 style={{ margin: "20px 0 0 0", fontSize: '30px', fontWeight: 'bold', color: 'var(--text-color, inherit)', fontFamily: activeFontFamily }}>
                ألمانيا - Deutschland
              </h1>

              <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '600', opacity: 0.85, color: 'var(--text-color, inherit)', fontFamily: activeFontFamily }}>
                كل ما يخص ألمانيا - Alles über Deutschland
              </h3>

              <Link to="/Aus/GermanJobsTable" className="nav-link-item" style={{ width: '100%', marginTop: '20px', textAlign: 'center', fontFamily: activeFontFamily }}>
                مجالات الأوسبيلدونغ - Ausbildung-Bereiche
              </Link>

              <h2 style={{ marginTop: '30px', marginBottom: 0, fontSize: '25px', fontWeight: 'bold', color: 'var(--text-color, inherit)', fontFamily: activeFontFamily }}>
                تمريض - Krankenpflege
              </h2>

              <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '600', opacity: 0.85, color: 'var(--text-color, inherit)', fontFamily: activeFontFamily }}>
                كل ما يخص التمريض - Alles über Krankenpflege
              </h3>
              <h3 style={{ margin: 0, fontSize: '16px', textAlign: "center", fontWeight: '600', lineHeight: '1.8', opacity: 0.85, color: 'var(--text-color, inherit)', fontFamily: activeFontFamily }}>
                بقا انا بطلب منكو اسئله تمريض
                <br />
                تقلولى المريض مريض
                <br />
                Der Patient ist krank
                <br />
                اومال هيكون بيستعبط
                <br />
                دنا هتنمر عليكو للصبح
                <br />
                نعم للتنمر 😂 😂
              </h3>

              {/* مكان الصورة مع باك جراوند بيضاء */}
              <div style={{
                width: '100%',
                backgroundColor: '#ffffff',
                borderRadius: '16px',
                padding: '15px',
                margin: '15px 0',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
                boxSizing: 'border-box'
              }}>
                <img
                  src={ process.env.PUBLIC_URL + "/10.jpeg"}
                  alt="موقع الصورة"
                  style={{ maxWidth: '100%', height: 'auto', display: 'block', borderRadius: '8px' }}
                />
              </div>

              <Link to="/tamreed" className="nav-link-item" style={{ width: '100%', textAlign: 'center', fontFamily: activeFontFamily }}>
                أعضاء الجسم الخارجية - Äußere Körperteile
              </Link>

              <Link to="/tamreed2" className="nav-link-item" style={{ width: '100%', textAlign: 'center', fontFamily: activeFontFamily }}>
                الأعضاء الداخلية - Die inneren Organe
              </Link>

              <Link to="/AllTopic/BodyAndHelthy" className="nav-link-item" style={{ width: '100%', textAlign: 'center', fontFamily: activeFontFamily }}>
                بنك كلمات الصحه و الجسم
              </Link>

              <Link to="/tamreed3" className="nav-link-item" style={{ width: '100%', textAlign: 'center', fontFamily: activeFontFamily }}>
                اسئله - اوجاع الجسم
              </Link>

              <Link to="/tamreed4" className="nav-link-item" style={{ width: '100%', textAlign: 'center', fontFamily: activeFontFamily }}>
                جمل - انا مش كويس خالث 🥺
                <br/>
              </Link>
              <Link to="/tamreed5" className="nav-link-item glowing-red-btn" style={{ width: '100%', textAlign: 'center', fontFamily: activeFontFamily ,  borderColor: "rgb(255, 40, 147)",
                    boxShadow: '0 0 15px rgb(255, 40, 147)  , 0 0 25px rgba(0, 213, 255, 0.6)',
                    animation: 'glowAnimation 1.5s infinite alternate',}}>
               اذيكو نورتو المستشفى - ابقو تعالو تانى
                <br/>
              </Link>
              <Link to="/tamreed6" className="nav-link-item glowing-red-btn" style={{ width: '100%', textAlign: 'center', fontFamily: activeFontFamily , borderColor: "rgb(255, 40, 147)",
                    boxShadow: '0 0 15px rgb(255, 40, 147)  , 0 0 25px rgba(0, 213, 255, 0.6)',
                    animation: 'glowAnimation 1.5s infinite alternate', }}>
               اقعد عشان افحصك - مش توجلعنا دمغنا
                <br/>
              </Link>
              <Link to="/tamreed7" className="nav-link-item glowing-red-btn" style={{ width: '100%', textAlign: 'center', fontFamily: activeFontFamily ,  borderColor: "rgb(255, 40, 147)",
                    boxShadow: '0 0 15px rgb(255, 40, 147)  , 0 0 25px rgba(0, 213, 255, 0.6)',
                    animation: 'glowAnimation 1.5s infinite alternate',}}>
               افتح بؤك خد الدوا - متصدعناااااش
                <br/>
              </Link>
              <Link to="/tamreed8" className="nav-link-item glowing-red-btn" style={{ width: '100%', textAlign: 'center', fontFamily: activeFontFamily ,  borderColor: "rgb(255, 40, 147)",
                    boxShadow: '0 0 15px rgb(255, 40, 147)  , 0 0 25px rgba(0, 213, 255, 0.6)',
                    animation: 'glowAnimation 1.5s infinite alternate',}}>
               انتا تعبان - انا تعبان اكتر منك
                <br/>
              </Link>
              <Link to="/tamreed9" className="nav-link-item glowing-red-btn" style={{ width: '100%', textAlign: 'center', fontFamily: activeFontFamily ,  borderColor: "rgb(255, 40, 147)",
                    boxShadow: '0 0 15px rgb(255, 40, 147)  , 0 0 25px rgba(0, 213, 255, 0.6)',
                    animation: 'glowAnimation 1.5s infinite alternate', }}>
               انتا تعبان - الف سلامه
                <br/>
              </Link>
              <Link to="/tamreed10" className="nav-link-item glowing-red-btn"  style={{ width: '100%', textAlign: 'center', fontFamily: activeFontFamily ,  borderColor: "rgb(255, 40, 147)",
                    boxShadow: '0 0 15px rgb(255, 40, 147)  , 0 0 25px rgba(0, 213, 255, 0.6)',
                    animation: 'glowAnimation 1.5s infinite alternate',}}>
               الحقوناااا - طوارء و الواد طارق
                <br/>
              </Link>

              <Link to="/tamreed11" className="nav-link-item glowing-red-btn"  style={{ width: '100%', textAlign: 'center', fontFamily: activeFontFamily ,  borderColor: "rgb(255, 40, 147)",
                    boxShadow: '0 0 15px rgb(255, 40, 147)  , 0 0 25px rgba(0, 213, 255, 0.6)',
                    animation: 'glowAnimation 1.5s infinite alternate', marginTop: '30px'}}>
               انتا دكتور طب تعلا اكشف عليا
                <br/>
              </Link>

              <Link to="/Gdwal" className="nav-link-item" style={{ width: '100%', textAlign: 'center', fontFamily: activeFontFamily ,visibility:'hidden'}}>
              جدول
                <br/>
              </Link>
            </div>
          </>
        } />

        <Route path="/alphabet" element={<Alphabet />} />
        <Route path="/colors" element={<Colors />} />
        <Route path="/numbers" element={<GermanNumbersApp />} />
        <Route path="/days" element={<Wochentage />} />
        <Route path="/Monate" element={<Monate />} />
        <Route path="/ReverseWords" element={<ReverseWords />} />
        <Route path="/Animals" element={<Animals />} />
        <Route path="/FruitAndVegetables" element={<FruitAndVegetables />} />
        <Route path="/Country" element={<Country />} />
        <Route path="/Uhr" element={<Uhr />} />
        <Route path="/Music" element={<Music />} />
        <Route path="/Gdwal" element={<Gdwal />} />
        <Route path="/Hamam" element={<Hamam />} />
        <Route path="/Similar" element={<Similar />} />
        <Route path="/Akkusativ" element={<Akkusativ />} />
        <Route path="/Dativ" element={<Dativ />} />
        <Route path="/GermanVerbsApp" element={<GermanVerbsApp />} />
        <Route path="/Mdrassa" element={<Mdrassa />} />
        <Route path="/Malapes" element={<Malapes />} />
        <Route path="/Sentences100FromLife" element={<Sentences100FromLife />} />

        {/*  */}
        <Route path="/SentencesFromLife" element={<SentencesFromLife />} />
<Route path="/SentencesFromLife/Sentences1" element={<Sentences1 />} />
<Route path="/SentencesFromLife/Sentences2" element={<Sentences2 />} />
<Route path="/SentencesFromLife/Sentences3" element={<Sentences3 />} />
<Route path="/SentencesFromLife/Sentences4" element={<Sentences4 />} />
<Route path="/SentencesFromLife/Sentences5" element={<Sentences5 />} />
<Route path="/SentencesFromLife/Sentences6" element={<Sentences6 />} />
<Route path="/SentencesFromLife/Sentences7" element={<Sentences7 />} />
<Route path="/SentencesFromLife/Sentences8" element={<Sentences8 />} />
<Route path="/SentencesFromLife/Sentences9" element={<Sentences9 />} />
<Route path="/SentencesFromLife/Sentences10" element={<Sentences10 />} />
<Route path="/SentencesFromLife/Sentences11" element={<Sentences11 />} />
<Route path="/SentencesFromLife/Sentences12" element={<Sentences12 />} />
<Route path="/SentencesFromLife/Sentences13" element={<Sentences13 />} />
<Route path="/SentencesFromLife/Sentences14" element={<Sentences14 />} />
<Route path="/SentencesFromLife/Sentences15" element={<Sentences15 />} />
<Route path="/SentencesFromLife/Sentences16" element={<Sentences16 />} />
<Route path="/SentencesFromLife/Sentences17" element={<Sentences17 />} />
<Route path="/SentencesFromLife/Sentences18" element={<Sentences18 />} />
<Route path="/SentencesFromLife/Sentences19" element={<Sentences19 />} />
<Route path="/SentencesFromLife/Sentences20" element={<Sentences20 />} />
<Route path="/SentencesFromLife/Sentences21" element={<Sentences21 />} />
<Route path="/SentencesFromLife/Sentences22" element={<Sentences22 />} />
<Route path="/SentencesFromLife/Sentences23" element={<Sentences23 />} />
<Route path="/SentencesFromLife/Sentences24" element={<Sentences24 />} />

{/*  */}
<Route path="/DerWords" element={<DerWords />} />
<Route path="/DasWords" element={<DasWords />} />
<Route path="/DieWords" element={<DieWords />} />

{/*  */}
<Route path="/EndDer" element={<EndDer />} />
<Route path="/EndDer/EndDerNew" element={<EndDerNew />} />
<Route path="/EndDer/EndDerEr" element={<EndDerEr />} />
<Route path="/EndDer/EndDerLing" element={<EndDerLing />} />
<Route path="/EndDer/EndDerIsmus" element={<EndDerIsmus />} />
<Route path="/EndDer/EndDerIst" element={<EndDerIst />} />
<Route path="/EndDer/EndDerOr" element={<EndDerOr />} />
<Route path="/EndDer/EndDerAnt" element={<EndDerAnt />} />
<Route path="/EndDer/EndDerEnt" element={<EndDerEnt />} />
<Route path="/EndDer/EndDerIker" element={<EndDerIker />} />
<Route path="/EndDer/EndDerEur" element={<EndDerEur />} />
<Route path="/EndDer/EndDerLoge" element={<EndDerLoge />} />
<Route path="/EndDer/EndDerOge" element={<EndDerOge />} />
<Route path="/EndDer/EndDerAr" element={<EndDerAr />} />
<Route path="/EndDer/EndDerÄr" element={<EndDerÄr />} />
<Route path="/EndDer/EndDerIer" element={<EndDerIer />} />
<Route path="/EndDer/EndDerAst" element={<EndDerAst />} />
<Route path="/EndDer/EndDerIch" element={<EndDerIch />} />
<Route path="/EndDer/EndDerIg" element={<EndDerIg />} />
<Route path="/EndDer/EndDerUs" element={<EndDerUs />} />
<Route path="/EndDer/EndDerEn" element={<EndDerEn />} />
<Route path="/EndDer/EndDerEl" element={<EndDerEl />} />
<Route path="/EndDer/EndDerLer" element={<EndDerLer />} />
<Route path="/EndDer/EndDerNer" element={<EndDerNer />} />


{/*  */}
<Route path="/EndDas" element={<EndDas />} />
<Route path="/EndDas/EndDasNew" element={<EndDasNew />} />
<Route path="/EndDas/EndDasChen" element={<EndDasChen />} />
<Route path="/EndDas/EndDasLein" element={<EndDasLein />} />
<Route path="/EndDas/EndDasMent" element={<EndDasMent />} />
<Route path="/EndDas/EndDasUm" element={<EndDasUm />} />
<Route path="/EndDas/EndDasMa" element={<EndDasMa />} />
<Route path="/EndDas/EndDasO" element={<EndDasO />} />
<Route path="/EndDas/EndDasTum" element={<EndDasTum />} />
<Route path="/EndDas/EndDasNis" element={<EndDasNis />} />
<Route path="/EndDas/EndDasZeug" element={<EndDasZeug />} />
<Route path="/EndDas/EndDasEtt" element={<EndDasEtt />} />
<Route path="/EndDas/EndDasGramm" element={<EndDasGramm />} />
<Route path="/EndDas/EndDasIum" element={<EndDasIum />} />
<Route path="/EndDas/EndDasEck" element={<EndDasEck />} />
<Route path="/EndDas/EndDasTel" element={<EndDasTel />} />
<Route path="/EndDas/EndDasAr" element={<EndDasAr />} />
<Route path="/EndDas/EndDasAt" element={<EndDasAt />} />
<Route path="/EndDas/EndDasAl" element={<EndDasAl />} />


{/*  */}
<Route path="/EndDie" element={<EndDie />} />
<Route path="/EndDie/EndDieKeit" element={<EndDieKeit />} />
<Route path="/EndDie/EndDieSchaft" element={<EndDieSchaft />} />
<Route path="/EndDie/EndDieTion" element={<EndDieTion />} />
<Route path="/EndDie/EndDieTät" element={<EndDieTät />} />
<Route path="/EndDie/EndDieIk" element={<EndDieIk />} />
<Route path="/EndDie/EndDieIe" element={<EndDieIe />} />
<Route path="/EndDie/EndDieEi" element={<EndDieEi />} />
<Route path="/EndDie/EndDieUr" element={<EndDieUr />} />
<Route path="/EndDie/EndDieE" element={<EndDieE />} />
<Route path="/EndDie/EndDieEnz" element={<EndDieEnz />} />
<Route path="/EndDie/EndDieAnz" element={<EndDieAnz />} />
<Route path="/EndDie/EndDieSion" element={<EndDieSion />} />
<Route path="/EndDie/EndDieAde" element={<EndDieAde />} />
<Route path="/EndDie/EndDieAge" element={<EndDieAge />} />
<Route path="/EndDie/EndDieIsse" element={<EndDieIsse />} />
<Route path="/EndDie/EndDieItis" element={<EndDieItis />} />
<Route path="/EndDie/EndDieIve" element={<EndDieIve />} />
<Route path="/EndDie/EndDieUre" element={<EndDieUre />} />
<Route path="/EndDie/EndDieEsse" element={<EndDieEsse />} />
<Route path="/EndDie/EndDieIne" element={<EndDieIne />} />
<Route path="/EndDie/EndDieEtte" element={<EndDieEtte />} />
<Route path="/EndDie/EndDieElle" element={<EndDieElle />} />
<Route path="/EndDie/EndDieAnce" element={<EndDieAnce />} />
<Route path="/EndDie/EndDieOse" element={<EndDieOse />} />


{/*  */}
<Route path="/Wfragen" element={<WFragen />} />

<Route path="/WFragen/WohinInDen" element={<WohinInDen />} />
<Route path="/WFragen/WohinIns" element={<WohinIns />} />
<Route path="/WFragen/WohinInDie" element={<WohinInDie />} />
<Route path="/WFragen/WohinOufDen" element={<WohinOufDen />} />
<Route path="/WFragen/WohinNach" element={<WohinNach />} />
{/* <Route path="/WFragen/WohinIn" element={<WohinIn />} /> */}
<Route path="/WFragen/WohinZu" element={<WohinZu />} />


{/*  */}
        <Route path="/LoveLife" element={<LoveLife />} />

        {/*  */}
        <Route path="/AllTopic" element={<AllTopic />} />
        <Route path="/AllTopic/ImportWords" element={<ImportWords />} />
        <Route path="/AllTopic/Dameer" element={<Dameer />} />
        <Route path="/AllTopic/T7eyat" element={<T7eyat />} />
        <Route path="/AllTopic/NumbersAndMath" element={<NumbersAndMath />} />
        <Route path="/AllTopic/CityAndTransport" element={<CityAndTransport />} />
        <Route path="/AllTopic/GermanVerbsApp" element={<GermanVerbsApp />} />
        <Route path="/AllTopic/Jops" element={<Jops />} />
        <Route path="/AllTopic/Abrag" element={<Abrag />} />
        <Route path="/AllTopic/Logat" element={<Logat />} />
        <Route path="/AllTopic/TimeAndDatePage" element={<TimeAndDatePage />} />
        <Route path="/AllTopic/TravelPage" element={<TravelPage />} />
        <Route path="/AllTopic/SchoolAndEducationPage" element={<SchoolAndEducationPage />} />
        <Route path="/AllTopic/EssenUndWasser" element={<EssenUndWasser />} />
        <Route path="/AllTopic/Shapes" element={<Shapes />} />
        <Route path="/AllTopic/BodyAndHelthy" element={<BodyAndHelthy />} />
        <Route path="/AllTopic/Clothes" element={<Clothes />} />
        <Route path="/AllTopic/Weather" element={<Weather />} />
        <Route path="/AllTopic/Internet" element={<Internet />} />
        <Route path="/AllTopic/EtgahWeWazn" element={<EtgahWeWazn />} />


        {/*  */}
        <Route path="/NewTopic1" element={<NewTopic1 />} />


        <Route path="/NewTopic1/Ta7eyaaHome" element={<Ta7eyaaHome />} />
        <Route path="/NewTopic1/Ta7eyaa/Ta7eyaaIm" element={<Ta7eyaaIm />} />
        <Route path="/NewTopic1/Ta7eyaa/Ta7eyaaKalemat" element={<Ta7eyaaKalemat />} />
        <Route path="/NewTopic1/Ta7eyaa/Ta7eyaaWada3" element={<Ta7eyaaWada3 />} />
        <Route path="/NewTopic1/Ta7eyaa/Ta7eyaaMo7dsaa" element={<Ta7eyaaMo7dsaa />} />


        <Route path="/NewTopic1/HausHome" element={<HausHome />} />
        <Route path="/NewTopic1/Haus/HausIm" element={<HausIm />} />
        <Route path="/NewTopic1/Haus/HausAsaas" element={<HausAsaas />} />
        <Route path="/NewTopic1/Haus/Haus" element={<Haus />} />
        <Route path="/NewTopic1/Haus/HausConversation" element={<HausConversation />} />
        <Route path="/NewTopic1/Haus/HausSentences" element={<HausSentences />} />
        <Route path="/NewTopic1/Haus/HausRooms" element={<HausRooms />} />
        <Route path="/NewTopic1/Haus/HausClean" element={<HausClean />} />
        <Route path="/NewTopic1/Haus/HausNaber" element={<HausNaber />} />
        <Route path="/NewTopic1/Haus/HausQuestion" element={<HausQuestion />} />
        <Route path="/NewTopic1/Haus/HausQuestion2" element={<HausQuestion2 />} />

        <Route path="/NewTopic1/FamilyHome" element={<FamilyHome />} />
        <Route path="/NewTopic1/Family/FamilyIm" element={<FamilyIm />} />
        <Route path="/NewTopic1/Family/Family" element={<Family />} />
        <Route path="/NewTopic1/Family/FamilySentences" element={<FamilySentences />} />
        <Route path="/NewTopic1/Family/FamilyConversation" element={<FamilyConversation />} />
        <Route path="/NewTopic1/Family/FamilyWifeConversation" element={<FamilyWifeConversation />} />
        <Route path="/NewTopic1/Family/FamilyStory" element={<FamilyStory />} />
        <Route path="/NewTopic1/Family/FamilyAboutConversation" element={<FamilyAboutConversation />} />
        <Route path="/NewTopic1/Family/FamilyMareg" element={<FamilyMareg />} />
        <Route path="/NewTopic1/Family/FamilyFriends" element={<FamilyFriends />} />
        {/* <Route path="/NewTopic1/Family/FamilyChild" element={<FamilyChild />} /> */}
        <Route path="/NewTopic1/Family/FamilyCelebrations" element={<FamilyCelebrations />} />
        <Route path="/NewTopic1/Family/FamilyProblems" element={<FamilyProblems />} />
        <Route path="/NewTopic1/Family/FamilyQuestion" element={<FamilyQuestion />} />
        <Route path="/NewTopic1/Family/FamilyQuestion2" element={<FamilyQuestion2 />} />



        <Route path="/NewTopic1/ChildHome" element={<ChildHome />} />
        <Route path="/NewTopic1/Child/ChildKalemat" element={<ChildKalemat />} />
        <Route path="/NewTopic1/Child/Child" element={<Child />} />
        <Route path="/NewTopic1/Child/ChildClothes" element={<ChildClothes />} />
        <Route path="/NewTopic1/Child/ChildSentences" element={<ChildSentences />} />
        <Route path="/NewTopic1/Child/ChildQuestion" element={<ChildQuestion />} />
        <Route path="/NewTopic1/Child/ChildMo7adsaa" element={<ChildMo7adsaa />} />



        <Route path="/NewTopic1/FoodAndDrinkHome" element={<FoodAndDrinkHome />} />
        <Route path="/NewTopic1/FoodAndDrink/FoodAndDrinkIm" element={<FoodAndDrinkIm />} />
        <Route path="/NewTopic1/FoodAndDrink/FoodAndDrinkAf3aal" element={<FoodAndDrinkAf3aal />} />
        <Route path="/NewTopic1/FoodAndDrink/FoodAndDrinkSefat" element={<FoodAndDrinkSefat />} />
        <Route path="/NewTopic1/FoodAndDrink/FoodAndDrinkHangry" element={<FoodAndDrinkHangry />} />
        <Route path="/NewTopic1/FoodAndDrink/FoodAndDrinkFruit" element={<FoodAndDrinkFruit />} />
        <Route path="/NewTopic1/FoodAndDrink/FoodAndDrinkVegetables" element={<FoodAndDrinkVegetables />} />
        <Route path="/NewTopic1/FoodAndDrink/FoodAndDrinkFruitAndVeg" element={<FoodAndDrinkFruitAndVeg />} />
        <Route path="/NewTopic1/FoodAndDrink/FoodAndDrinkSentences" element={<FoodAndDrinkSentences />} />
        <Route path="/NewTopic1/FoodAndDrink/FoodAndDrinkMksarat" element={<FoodAndDrinkMksarat />} />
        <Route path="/NewTopic1/FoodAndDrink/FoodAndDrinkBokoloyat" element={<FoodAndDrinkBokoloyat />} />
        <Route path="/NewTopic1/FoodAndDrink/FoodAndDrinkM5bozat" element={<FoodAndDrinkM5bozat />} />
        <Route path="/NewTopic1/FoodAndDrink/FoodAndDrinkRooz" element={<FoodAndDrinkRooz />} />
        <Route path="/NewTopic1/FoodAndDrink/FoodAndDrinkGbna" element={<FoodAndDrinkGbna />} />
        <Route path="/NewTopic1/FoodAndDrink/FoodAndDrinkL7maa" element={<FoodAndDrinkL7maa />} />
        <Route path="/NewTopic1/FoodAndDrink/FoodAndDrinkFish" element={<FoodAndDrinkFish />} />
        <Route path="/NewTopic1/FoodAndDrink/FoodAndDrinkZayoot" element={<FoodAndDrinkZayoot />} />
        <Route path="/NewTopic1/FoodAndDrink/FoodAndDrink3sal" element={<FoodAndDrink3sal />} />
        <Route path="/NewTopic1/FoodAndDrink/FoodAndDrinkMshrobat" element={<FoodAndDrinkMshrobat />} />
        <Route path="/NewTopic1/FoodAndDrink/FoodAndDrinkQuestion" element={<FoodAndDrinkQuestion />} />
        <Route path="/NewTopic1/FoodAndDrink/FoodAndDrinkMo7dsaa" element={<FoodAndDrinkMo7dsaa />} />


        <Route path="/NewTopic1/SuperMarktHome" element={<SuperMarktHome />} />
        <Route path="/NewTopic1/SuperMarkt/SuperMarkt" element={<SuperMarkt />} />
        <Route path="/NewTopic1/SuperMarkt/SuperMarktBuy" element={<SuperMarktBuy />} />
        <Route path="/NewTopic1/SuperMarkt/SuperMarktKascher" element={<SuperMarktKascher />} />
        <Route path="/NewTopic1/SuperMarkt/SuperMarktSentences" element={<SuperMarktSentences />} />
        <Route path="/NewTopic1/SuperMarkt/SuperMarktQuestion" element={<SuperMarktQuestion />} />


        <Route path="/NewTopic1/KitchenHome" element={<KitchenHome />} />
        <Route path="/NewTopic1/Kitchen/KitchenMatba5" element={<KitchenMatba5 />} />
        <Route path="/NewTopic1/Kitchen/KitchenAdawat" element={<KitchenAdawat />} />
        <Route path="/NewTopic1/Kitchen/KitchenAghezaa" element={<KitchenAghezaa />} />
        <Route path="/NewTopic1/Kitchen/KitchenMostalzamaat" element={<KitchenMostalzamaat />} />
        <Route path="/NewTopic1/Kitchen/KitchenQuestion" element={<KitchenQuestion />} />
        <Route path="/NewTopic1/Kitchen/KitchenMo7adsaa" element={<KitchenMo7adsaa />} />


        <Route path="/NewTopic1/RestaurantHome" element={<RestaurantHome />} />
        <Route path="/NewTopic1/Restaurant/RestaurantMat3am" element={<RestaurantMat3am />} />
        <Route path="/NewTopic1/Restaurant/RestaurantInside" element={<RestaurantInside />} />
        <Route path="/NewTopic1/Restaurant/RestaurantCaffee" element={<RestaurantCaffee />} />
        <Route path="/NewTopic1/Restaurant/RestaurantTalabaat" element={<RestaurantTalabaat />} />
        <Route path="/NewTopic1/Restaurant/RestaurantNezaam" element={<RestaurantNezaam />} />
        <Route path="/NewTopic1/Restaurant/RestaurantQuestion" element={<RestaurantQuestion />} />
        <Route path="/NewTopic1/Restaurant/RestaurantMo7dsaa" element={<RestaurantMo7dsaa />} />


        <Route path="/NewTopic1/CityAndTransportaHome" element={<CityAndTransportaHome />} />
        <Route path="/NewTopic1/CityAndTransporta/CityAndTransportaAf3al" element={<CityAndTransportaAf3al />} />
        <Route path="/NewTopic1/CityAndTransporta/CityAndTransportaMadena" element={<CityAndTransportaMadena />} />
        <Route path="/NewTopic1/CityAndTransporta/CityAndTransportaMabany" element={<CityAndTransportaMabany />} />
        <Route path="/NewTopic1/CityAndTransporta/CityAndTransportaMwasalat" element={<CityAndTransportaMwasalat />} />
        <Route path="/NewTopic1/CityAndTransporta/CityAndTransportaMror" element={<CityAndTransportaMror />} />
        <Route path="/NewTopic1/CityAndTransporta/CityAndTransporta7orof" element={<CityAndTransporta7orof />} />
        <Route path="/NewTopic1/CityAndTransporta/CityAndTransportaKarat" element={<CityAndTransportaKarat />} />
        <Route path="/NewTopic1/CityAndTransporta/CityAndTransportaTabe3a" element={<CityAndTransportaTabe3a />} />
        <Route path="/NewTopic1/CityAndTransporta/CityAndTransportaWe7dat" element={<CityAndTransportaWe7dat />} />
        <Route path="/NewTopic1/CityAndTransporta/CityAndTransportaMataar" element={<CityAndTransportaMataar />} />
        <Route path="/NewTopic1/CityAndTransporta/CityAndTransportaMetro" element={<CityAndTransportaMetro />} />
        <Route path="/NewTopic1/CityAndTransporta/CityAndTransporta7agz" element={<CityAndTransporta7agz />} />
        <Route path="/NewTopic1/CityAndTransporta/CityAndTransportaWasf" element={<CityAndTransportaWasf />} />
        <Route path="/NewTopic1/CityAndTransporta/CityAndTransportaMaschkelaa" element={<CityAndTransportaMaschkelaa />} />
        <Route path="/NewTopic1/CityAndTransporta/CityAndTransportaQuestion" element={<CityAndTransportaQuestion />} />
        <Route path="/NewTopic1/CityAndTransporta/CityAndTransportaMo7adsaa" element={<CityAndTransportaMo7adsaa />} />



        <Route path="/NewTopic1/SafarWaSey7aHome" element={<SafarWaSey7aHome />} />
        <Route path="/NewTopic1/SafarWaSey7a/SafarWaSey7aAf3al" element={<SafarWaSey7aAf3al />} />
        <Route path="/NewTopic1/SafarWaSey7a/SafarWaSey7a" element={<SafarWaSey7a />} />
        <Route path="/NewTopic1/SafarWaSey7a/SafarWaSey7aRe7alat" element={<SafarWaSey7aRe7alat />} />
        <Route path="/NewTopic1/SafarWaSey7a/SafarWaSey7aFanadek" element={<SafarWaSey7aFanadek />} />
        <Route path="/NewTopic1/SafarWaSey7a/SafarWaSey7aMata3em" element={<SafarWaSey7aMata3em />} />
        <Route path="/NewTopic1/SafarWaSey7a/SafarWaSey7aTaks" element={<SafarWaSey7aTaks />} />
        <Route path="/NewTopic1/SafarWaSey7a/SafarWaSey7aTasawok" element={<SafarWaSey7aTasawok />} />
        <Route path="/NewTopic1/SafarWaSey7a/SafarWaSey7aSafar" element={<SafarWaSey7aSafar />} />
        <Route path="/NewTopic1/SafarWaSey7a/SafarWaSey7aMatar" element={<SafarWaSey7aMatar />} />
        <Route path="/NewTopic1/SafarWaSey7a/SafarWaSey7aFondok" element={<SafarWaSey7aFondok />} />
        <Route path="/NewTopic1/SafarWaSey7a/SafarWaSey7aRe7laa" element={<SafarWaSey7aRe7laa />} />
        <Route path="/NewTopic1/SafarWaSey7a/SafarWaSey7aTayaraan" element={<SafarWaSey7aTayaraan />} />
        <Route path="/NewTopic1/SafarWaSey7a/SafarWaSey7aAamaken" element={<SafarWaSey7aAamaken />} />
        <Route path="/NewTopic1/SafarWaSey7a/SafarWaSey7aAmaknSey7a" element={<SafarWaSey7aAmaknSey7a />} />
        <Route path="/NewTopic1/SafarWaSey7a/SafarWaSey7aTaa5eer" element={<SafarWaSey7aTaa5eer />} />
        <Route path="/NewTopic1/SafarWaSey7a/SafarWaSey7aAmaan" element={<SafarWaSey7aAmaan />} />
        <Route path="/NewTopic1/SafarWaSey7a/SafarWaSey7aQuestion" element={<SafarWaSey7aQuestion />} />
        <Route path="/NewTopic1/SafarWaSey7a/SafarWaSey7aMo7adsaa" element={<SafarWaSey7aMo7adsaa />} />



{/*  */}
        <Route path="/Shahd" element={<Shahd />} />
        <Route path="/TypeOfMeat" element={<TypeOfMeat />} />
        <Route path="/TypeOfFish" element={<TypeOfFish />} />
        <Route path="/M5bozat" element={<M5bozat/>} />
        <Route path="/Talagaa" element={<Talagaa/>} />
        <Route path="/Matba5" element={<Matba5/>} />
        <Route path="/Tawapel" element={<Tawapel/>} />

{/*  */}
        <Route path="/grad4" element={<Grad4 />} />
        <Route path="/grad4/Lektion2X1" element={<Lektion2X1 />} />
        <Route path="/grad4/Lektion3X1" element={<Lektion3X1 />} />
        <Route path="/grad4/lektion3" element={<Lektion3X1 />} />
        <Route path="/grad4/Lektion2Exercises" element={<Lektion2Exercises />} />
        <Route path="/grad4/Lektion3Exercises" element={<Lektion3Exercises />} />
        <Route path="/grad4/Lektion3Words" element={<Lektion3Words />} />
        <Route path="/grad4/lektion4" element={<Lektion4X1 />} />
        <Route path="/grad4/lektion5" element={<Lektion5X1 />} />
        <Route path="/grad4/Lektion6" element={<Lektion6X1 />} />
        <Route path="/grad4/Lektion6Exercises" element={<Lektion6Exercises />} />
        <Route path="/grad4/Lektion7" element={<Lektion7X1 />} />
        <Route path="/grad4/Lektion7Exercises" element={<Lektion7Exercises />} />
        <Route path="/grad4/GermanPractice" element={<GermanPractice />} />
        <Route path="/grad4/Lektion4Exercises" element={<Lektion4Exercises />} />

        <Route path="/grad4/term2/lektion1" element={<Term2Lektion1 />} />
        <Route path="/grad4/term2/Term2Lektion1Exercises" element={<Term2Lektion1Exercises />} />
        <Route path="/grad4/term2/Term2Lektion1Exercises2" element={<Term2Lektion1Exercises2 />} />
        <Route path="/grad4/term2/Term2Lektion1Exercises3" element={<Term2Lektion1Exercises3 />} />
        <Route path="/grad4/term2/Term2Lektion1Exercises4" element={<Term2Lektion1Exercises4 />} />
        <Route path="/grad4/term2/Term2Lektion4" element={<Term2Lektion4 />} />

        <Route path="/A1" element={<A1 />} />
        <Route path="/A1/SwrA1" element={<SwrA1 />} />
        <Route path="/A1/SwrVerpA1" element={<SwrVerpA1 />} />
        <Route path="/A1/A1GermanQuestions" element={<A1GermanQuestions />} />
        <Route path="/A1/A1Sentences" element={<A1Sentences />} />
        <Route path="/A1/A1Story" element={<A1Story />} />


        <Route path="/A1Sentences" element={<A1SentencesNew />} />
        <Route path="/A1Sentences/A1Und" element={<A1Und />} />
        <Route path="/A1Sentences/A1Aber" element={<A1Aber />} />
        <Route path="/A1Sentences/A1Oder" element={<A1Oder />} />
        <Route path="/A1Sentences/A1Sondern" element={<A1Sondern />} />
        <Route path="/A1Sentences/A1Dass" element={<A1Dass />} />
        <Route path="/A1Sentences/A1Weil" element={<A1Weil />} />
        <Route path="/A1Sentences/A1Denn" element={<A1Denn />} />
        <Route path="/A1Sentences/A1Wenn" element={<A1Wenn />} />
        <Route path="/A1Sentences/A1Deshalb" element={<A1Deshalb />} />
        <Route path="/A1Sentences/A1Darum" element={<A1Darum />} />
        <Route path="/A1Sentences/A1Dann" element={<A1Dann />} />
        <Route path="/A1Sentences/A1Danach" element={<A1Danach />} />
        <Route path="/A1Sentences/A1Zuerst" element={<A1Zuerst />} />
        <Route path="/A1Sentences/A1Auch" element={<A1Auch />} />
        <Route path="/A1Sentences/A1Nur" element={<A1Nur />} />
        <Route path="/A1Sentences/A1Sogar" element={<A1Sogar />} />
        <Route path="/A1Sentences/A1Trotzdem" element={<A1Trotzdem />} />


        <Route path="/A2" element={<A2 />} />
        <Route path="/A2/SwrA2" element={<SwrA2 />} />

        <Route path="/A2Sentences" element={<A2SentencesNew />} />
        <Route path="/A2Sentences/A2Weil" element={<A2Weil />} />
        <Route path="/A2Sentences/A2Deshalb" element={<A2Deshalb />} />
        <Route path="/A2Sentences/A2Trotzdem" element={<A2Trotzdem />} />
        <Route path="/A2Sentences/A2Bevor" element={<A2Bevor />} />
        <Route path="/A2Sentences/A2Falls" element={<A2Falls />} />
        <Route path="/A2Sentences/A2Ob" element={<A2Ob />} />
        <Route path="/A2Sentences/A2Nachdem" element={<A2Nachdem />} />
        <Route path="/A2Sentences/A2Seitdem" element={<A2Seitdem />} />
        <Route path="/A2Sentences/A2Sobald" element={<A2Sobald />} />
        <Route path="/A2Sentences/A2Bis" element={<A2Bis />} />
        <Route path="/A2Sentences/A2Solange" element={<A2Solange />} />
        <Route path="/A2Sentences/A2Als" element={<A2Als />} />
        <Route path="/A2Sentences/A2Damit" element={<A2Damit />} />
        <Route path="/A2Sentences/A2Während" element={<A2Während />} />

        <Route path="/B1" element={<B1 />} />
        <Route path="/B1/SwrB1" element={<SwrB1 />} />

        <Route path="/B1Sentences" element={<B1SentencesNew />} />
        <Route path="/B1Sentences/B1Da" element={<B1Da />} />
        <Route path="/B1Sentences/B1Also" element={<B1Also />} />
        <Route path="/B1Sentences/B1Doch" element={<B1Doch />} />
        <Route path="/B1Sentences/B1Obwohl" element={<B1Obwohl />} />
        <Route path="/B1Sentences/B1Während" element={<B1Während />} />
        <Route path="/B1Sentences/B1Wegen" element={<B1Wegen />} />
        <Route path="/B1Sentences/B1Trotz" element={<B1Trotz />} />
        <Route path="/B1Sentences/B1Nämlich" element={<B1Nämlich />} />
        <Route path="/B1Sentences/B1Sodass" element={<B1Sodass />} />
        <Route path="/B1Sentences/B1AuchWenn" element={<B1AuchWenn />} />
        <Route path="/B1Sentences/B1ZwarAber" element={<B1ZwarAber />} />
        <Route path="/B1Sentences/B1Jedoch" element={<B1Jedoch />} />
        <Route path="/B1Sentences/B1Dagegen" element={<B1Dagegen />} />
        <Route path="/B1Sentences/B1Allerdings" element={<B1Allerdings />} />
        <Route path="/B1Sentences/B1ImGegensatzZu" element={<B1ImGegensatzZu />} />
        <Route path="/B1Sentences/B1Dank" element={<B1Dank />} />
        <Route path="/B1Sentences/B1Daher" element={<B1Daher />} />
        <Route path="/B1Sentences/B1Deswegen" element={<B1Deswegen />} />
        <Route path="/B1Sentences/B1Darum" element={<B1Darum />} />
        <Route path="/B1Sentences/B1Aber" element={<B1Aber />} />


        <Route path="/B2" element={<B2 />} />
        <Route path="/B2/SwrB2" element={<SwrB2 />} />

        <Route path="/C1" element={<C1 />} />
        <Route path="/C1/SwrC1" element={<SwrC1 />} />


        <Route path="/Aus/GermanJobsTable" element={<GermanJobsTable />} />

        <Route path="/tamreed" element={<Tamreed />} />
        <Route path="/tamreed2" element={<Tamreed2 />} />
        <Route path="/tamreed3" element={<Tamreed3 />} />
        <Route path="/tamreed4" element={<Tamreed4 />} />
        <Route path="/tamreed5" element={<Tamreed5 />} />
        <Route path="/tamreed6" element={<Tamreed6 />} />
        <Route path="/tamreed7" element={<Tamreed7 />} />
        <Route path="/tamreed8" element={<Tamreed8 />} />
        <Route path="/tamreed9" element={<Tamreed9 />} />
        <Route path="/tamreed10" element={<Tamreed10 />} />
        <Route path="/tamreed11" element={<Tamreed11 />} />


        <Route path="*" element={<EmptyPage />} />
      </Routes>

      {showScrollTop && (
        <button
          onClick={handleScrollButtonClick}
          onMouseDown={handlePressStart}
          onMouseUp={handlePressEnd}
          onMouseLeave={handlePressEnd}
          onTouchStart={handlePressStart}
          onTouchEnd={handlePressEnd}
          style={{
            position: 'fixed', bottom: '20px', right: '20px', zIndex: 1000,
            padding: '10px 16px', borderRadius: '20px', backgroundColor: 'var(--card-bg)',
            color: 'var(--text-color)', border: '1px solid var(--card-border)',
            fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 6px rgba(0,0,0,0.2)',
            transition: 'all 0.3s ease', fontFamily: activeFontFamily,
            userSelect: 'none', WebkitUserSelect: 'none'
          }}
        >
          طلعنى ⬆️
        </button>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&family=Courgette&display=swap');

        @keyframes glowAnimation {
          0% {
            box-shadow: 0 0 10px rgba(68, 239, 68, 0.8);
          }
          100% {
            box-shadow: 0 0 25px rgba(246, 246, 246, 0.9);
          }
        }
      `}</style>
    </div>
  );
}

export default App;