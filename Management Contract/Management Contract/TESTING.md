# Scénario de test — Management Contract

Application à 4 rôles : **admin**, **client**, **fournisseur**, **legal**. Un contrat suit le flux
`brouillon → en attente du fournisseur → en attente de legal → signé` (ou `rejeté`), puis un litige peut être ouvert après signature.

## 1. Préparer l'environnement

| Service | Dossier | Port | Commande |
|---|---|---|---|
| MongoDB | — | 27017 | `mongod` (ou `MONGO_URI` vers Atlas) |
| API | `Admin/Backend` | 4000 | `npm install` puis `npm start` |
| Admin | `Admin/Admin` | 3000 | `npm install --ignore-scripts` puis `npm start` |
| Client | `client` | 3001 | `PORT=3001 npm start` |
| Legal | `legal` | 3002 | `PORT=3002 npm start` |
| Fournisseur | `fourinsseur_des_services` | 3003 | `PORT=3003 npm start` |

Sous Windows PowerShell : `$env:PORT=3001; npm start`. Si `npm install` échoue sur `iltorb`, ajouter `--ignore-scripts`.

Créer les comptes internes (legal et admin ne s'inscrivent pas eux-mêmes) :

```powershell
cd Admin/Backend
$env:SEED_LEGAL_PASSWORD="<mot de passe legal>"; $env:SEED_ADMIN_PASSWORD="<mot de passe admin>"; npm run seed
```

Les clients et fournisseurs s'inscrivent depuis leur écran de connexion (« No account? Register »).

## 2. Test automatisé de l'API (61 vérifications)

```powershell
cd Admin/Backend
$env:LEGAL_PASSWORD="<mot de passe legal>"; $env:ADMIN_PASSWORD="<mot de passe admin>"; npm run test:scenario
```

Il couvre : accès sans jeton, inscription/connexion, rôles interdits à l'inscription, droits par rôle, isolation entre
clients, brouillon (modifier/supprimer), soumission, acceptation/refus par le fournisseur puis legal, historique, litige,
transitions impossibles, accès admin (tous les contrats, utilisateurs, modèles).

## 3. Scénario manuel dans le navigateur

Utiliser des données de test (ex. `client1`, `prov1`).

### A. Admin — `http://localhost:3000`
1. Ouvrir `/admin/dashboard` sans session → redirection vers `/login`.
2. Se connecter avec un compte **legal** → message « This account is not an admin account ».
3. Se connecter avec le compte **admin** → Dashboard ; la barre affiche « Logout (admin) ».
4. **Create Template** : saisir un titre + un texte, cliquer **Publish** → retour sur Manager Template, statut *Published*.
5. Dashboard : le compteur *Published* augmente. **Table List** : le modèle apparaît.
6. **Users** : les comptes de tous les rôles sont listés, sans mot de passe. **Contracts** : tous les contrats.
7. **Logout** → retour sur `/login` ; revenir en arrière dans l'historique ne doit pas ré-ouvrir l'admin.

### B. Client — `http://localhost:3001`
1. Connexion avec mauvais mot de passe → message d'erreur, pas de redirection.
2. **Register** (client1) puis arrivée sur *Contract Manager* (liste vide).
3. **Template** : le modèle publié par l'admin est visible (texte, pas de HTML brut).
4. **New contract** : titre vide → erreur « Title is required » ; remplir titre + fournisseur (`prov1`) → **Save as draft**.
5. Le contrat apparaît en *Draft* avec **Submit** et **Delete**. Cliquer **Submit** → *Waiting for provider*, plus de boutons.
6. **Settings** : affiche le nom d'utilisateur et le rôle réels ; **Sign out** ramène au login.

### C. Fournisseur — `http://localhost:3003`
1. Connexion `prov1` : le contrat soumis apparaît avec **Accept / Reject**. (Un brouillon non soumis ne doit PAS apparaître.)
2. **Accept** → *Waiting for legal review*.
3. Avec un second contrat : **Reject** → *Rejected* (visible côté client).

### D. Legal — `http://localhost:3002`
1. Pas de bouton « Register » (comptes internes uniquement). Connexion avec le compte seed.
2. Le Dashboard liste uniquement les contrats à partir de « en attente de legal ».
3. **Approve & sign** → *Signed*.

### E. Retour client / fournisseur
1. Le contrat est *Signed* ; **Open dispute** est proposé → *In dispute* (plus aucune action possible).
2. Côté admin (*Contracts*), le contrat est visible avec son statut final.

### F. Sécurité
- Sans session, ouvrir `/ManagerContract` (client/fournisseur) ou `/Dashboard` (legal) → redirigé vers `/login`.
- Un compte d'un autre rôle ne peut pas se connecter dans une application qui n'est pas la sienne
  (« This account is not a client account »).

## 4. Responsive (à répéter sur chaque application)

Tailles : 320, 375 (téléphone), 768 (tablette), 1024, 1440 (desktop). Dans le navigateur : outils de développement → mode appareil.

- Aucune barre de défilement horizontale sur toute la page.
- Téléphone : menu via le bouton hamburger (il se referme après un clic), les listes de contrats sont des cartes empilées,
  les boutons sont pleine largeur et faciles à toucher, les champs ne déclenchent pas de zoom.
- Tablette/desktop : tableaux complets, barre latérale visible.
- Écran de connexion : carte centrée, lisible dès 320 px.

## 5. Langues (FR / EN) et mode sombre

Chaque application (Admin, client, fournisseur, legal) a, en haut à droite, un sélecteur **FR | EN** et un bouton
soleil/lune. Sur l'écran de connexion, ils sont en haut à droite de la page.

1. **Langue par défaut** : celle du navigateur (français si le navigateur est en français, sinon anglais).
2. Cliquer sur **EN** puis **FR** : tous les textes changent (menu, titres, colonnes, boutons, statuts, messages d'erreur,
   dates) sans se reconnecter. Aucun texte anglais ne doit rester en mode FR (hors données saisies par les utilisateurs).
3. Provoquer des erreurs dans les deux langues : mauvais mot de passe, titre de contrat vide, connexion avec un compte d'un
   autre rôle. Les messages doivent être traduits.
4. **Mode sombre** : cliquer sur la lune. Fond, cartes, tableaux, formulaires, menus, badges de statut, éditeur de texte
   (Admin) et écran de connexion doivent rester lisibles (texte clair sur fond sombre, badges visibles).
5. **Mémorisation** : recharger la page. La langue choisie et le thème sont conservés (stockés par application dans le
   navigateur). Sans choix préalable, le thème suit la préférence du système.
6. Vérifier ces points aussi sur téléphone (375 px) : les boutons langue/thème restent accessibles et la page ne déborde pas.
