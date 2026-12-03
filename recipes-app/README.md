# Receptų programėlė (React + json-server)

Vite + React programėlė su registracija, prisijungimu, apsaugotais maršrutais ir asmeniniu mėgstamiausių receptų sąrašu. Receptai gaunami iš [DummyJSON](https://dummyjson.com/recipes), naudotojai ir mėgstamiausi saugomi vietiniame `json-server`.

## Paleidimas

```bash
npm install
npm start          # paleidžia Vite (http://localhost:5173) ir json-server (http://localhost:3001)
```

Arba atskirai dviejuose terminaluose: `npm run server` ir `npm run dev`.

Demonstracinis naudotojas: `demo@example.com` / `demo123`.

## Struktūra

```
db.json                      json-server duomenys (users, favorites)
src/
  api/                       fetch užklausos (http.js tikrina response.ok)
  context/                   AuthContext + AuthProvider, FavoritesContext + FavoritesProvider
  components/                ProtectedRoute, Navbar, RecipeList, RecipeCard, Pagination, FavoriteButton...
  pages/                     Home, Login, Register, Dashboard, RecipeDetail, Favorites, NotFound
  utils/validation.js        formų validacija
```

## Maršrutai

| Maršrutas     | Turinys                               | Prieiga        |
| ------------- | ------------------------------------- | -------------- |
| `/`           | Pagrindinis puslapis                  | Vieša          |
| `/login`      | Prisijungimo forma                    | Vieša          |
| `/register`   | Registracijos forma                   | Vieša          |
| `/dashboard`  | Receptų sąrašas su puslapiavimu       | Tik prisijungus |
| `/recipe/:id` | Išsami recepto peržiūra               | Tik prisijungus |
| `/favorites`  | Asmeniniai mėgstamiausi receptai      | Tik prisijungus |

## Sprendimo pastabos

- Naudotojas (`id`, `name`, `email`, be slaptažodžio) saugomas `sessionStorage` ir atkuriamas perkrovus puslapį. `ProtectedRoute` laukia atkūrimo pabaigos (`isLoading`) prieš nukreipdamas.
- Prisijungiant serveriui siunčiamas tik el. paštas (`GET /users?email=...`), slaptažodis lyginamas kliente – tai **mokomoji imitacija**. Slaptažodis nepatenka į URL, kontekstą ar naršyklės saugyklą.
- Mėgstamiausių įrašas: `{ id, userId, recipeId, name, image }`. `userId` imamas iš autentifikacijos konteksto. Šalinama `DELETE /favorites/:id` pagal įrašo `id`.
- Dublikatų prevencija: tikrinama vietinė būsena ir serveris (`GET /favorites?userId=&recipeId=`), o vykstančios užklausos metu mygtukas išjungtas.
- Atsijungus išvalomas kontekstas, `sessionStorage` įrašas ir mėgstamiausių būsena; serverio įrašai lieka.
- Puslapis saugomas URL (`/dashboard?page=3`), todėl išlieka perkrovus ar grįžus atgal.

## Saugumo ribos

Paprastas `json-server` neturi tikros autentifikacijos: slaptažodžiai saugomi atviru tekstu, o bet kas gali skaityti `/users` ar `/favorites`. `ProtectedRoute` riboja tik React puslapių rodymą. Tikram sprendimui reikėtų serverio autentifikacijos (pvz., JWT), slaptažodžių maišos (bcrypt/argon2) ir teisių tikrinimo kiekvienai užklausai.
