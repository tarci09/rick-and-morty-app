# Rick and Morty App

Mobilna aplikacija v ogrodju **Expo (React Native + TypeScript)** z **Expo Router**, ki prikazuje like iz serije *Rick and Morty*.

## Uporabljen API

- **Rick and Morty API** (`https://rickandmortyapi.com/api/character`) – javni REST API, ki ne zahteva API ključa.

## Funkcionalnosti

- **Seznam likov:** Pridobivanje podatkov s `fetch` (`useState`, `useEffect`) in prikaz v `FlatList` s sliko, imenom, statusom in vrsto.
- **Podrobnosti lika:** Ob kliku na lik se odpre podrobnostni zaslon (`character/[id]`) s podrobnejšimi podatki (spol, izvor, zadnja lokacija).
- **Stanje nalaganja in napake:** Prikaz `ActivityIndicator` med nalaganjem, obvestilo o napaki z gumbom **Poskusi znova** ter osveževanje s potegom navzdol (`RefreshControl`).
- **Iskanje in filtriranje:** Iskanje po imenu in filtriranje po statusu (`Vsi`, `Alive`, `Dead`, `unknown`).

## Navodila za zagon

```bash
npm install
npx expo start