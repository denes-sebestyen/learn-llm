# II. Fejlesztés AI-val

> **Tervezet:** a kötet tanulási céljai és moduljai még szakmai review előtt állnak.

Ez a kötet programozási alapismeretekkel rendelkező olvasóknak szól. A cél nem egy konkrét coding assistant megtanulása, hanem annak felismerése, hogy mikor javítja az AI a fejlesztés eredményét, és mikor növeli a teljes költséget vagy kockázatot.

Az első kötet mentális modelljeire építünk, de annak elolvasása nem kötelező.

## Tervezett modulok

1. **Mikor érdemes AI-t használni?** — Feladatválasztás, ellenőrzési költség, kézi és AI-val támogatott megoldás összevetése.
2. **Kontextus és specifikáció** — Követelmények, invariánsok, kódbázis, feladatbontás és iteráció.
3. **Kódgenerálás és megértés** — Kis változtatások, diff review, mentális modell, technikai adósság.
4. **Hibakeresés** — Hipotézisek, reprodukció, bizonyítékok és a túl korai következtetések elkerülése.
5. **Tesztelés** — Független elvárások, edge case-ek, közös hibás feltételezések az implementációban és a tesztben.
6. **Refaktorálás és architektúra** — Alternatívák, tradeoffok, kompatibilitás és emberi döntési felelősség.
7. **Agentic coding** — Jogosultságok, sandbox, kis lépések, ellenőrzési pontok és visszaállítás.
8. **Biztonság és adatvédelem** — Titkok, ügyféladatok, függőségek, licencelés és prompt injection.
9. **Hatékonyság és csapatmunka** — Átfutási idő, review, utómunka, minőség, közös szabályok és készségmegőrzés.

## Mintagyakorlat

Egy hibás unit test javítására az AI az implementáció módosítását javasolja. A tanuló feladata annak eldöntése, hogy a teszt, az implementáció vagy a követelmény hibás-e. Először reprodukálja a problémát, majd független bizonyítékot keres, és csak ezután választ változtatást.

## Tervezett felmérés

A meglévő diagnosztikai dimenziók mellett vizsgáljuk a feladatválasztást, a kódellenőrzést és a változtatások következményeinek felismerését. A gyorsaság önmagában nem sikerfeltétel.

## Amit érdemes megjegyezni

Az AI által előállított kód nem kész eredmény: a helyességért és a karbantarthatóságért továbbra is a fejlesztési folyamat felel.
