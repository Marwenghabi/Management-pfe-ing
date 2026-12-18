/*
 * Scénario de test de bout en bout (API) : admin, client, fournisseur, legal.
 *
 * Prérequis : backend lancé + comptes internes créés avec `npm run seed`.
 * Usage :
 *   API_URL=http://localhost:4000 LEGAL_PASSWORD=... ADMIN_PASSWORD=... node tests/scenario.js
 */
const http = require('http')
const { URL } = require('url')

const API = new URL(process.env.API_URL || 'http://localhost:4000')
const LEGAL_PASSWORD = process.env.LEGAL_PASSWORD || process.env.SEED_LEGAL_PASSWORD
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || process.env.SEED_ADMIN_PASSWORD
const RUN = Date.now().toString(36)

function request(method, path, { token, body } = {}) {
    return new Promise((resolve, reject) => {
        const data = body ? JSON.stringify(body) : null
        const req = http.request({
            hostname: API.hostname, port: API.port, path, method,
            headers: Object.assign(
                { 'Content-Type': 'application/json' },
                token ? { Authorization: 'Bearer ' + token } : {},
                data ? { 'Content-Length': Buffer.byteLength(data) } : {}
            )
        }, res => {
            let raw = ''
            res.on('data', c => (raw += c))
            res.on('end', () => {
                let json = null
                try { json = raw ? JSON.parse(raw) : null } catch (e) { /* non JSON */ }
                resolve({ status: res.statusCode, body: json })
            })
        })
        req.on('error', reject)
        if (data) req.write(data)
        req.end()
    })
}

let passed = 0
let failed = 0
const failures = []
function check(name, condition, detail) {
    if (condition) { passed++; console.log('  \u2713 ' + name) } else {
        failed++; failures.push(name + (detail ? ' -> ' + detail : ''))
        console.log('  \u2717 ' + name + (detail ? '  [' + detail + ']' : ''))
    }
}
const expectStatus = (name, res, status) => check(name, res.status === status, 'attendu ' + status + ', reçu ' + res.status + ' ' + JSON.stringify(res.body))

;(async () => {
    console.log('API : ' + API.href)

    console.log('\n[1] Sécurité de base')
    expectStatus('route inconnue -> 404', await request('GET', '/nimporte-quoi'), 404)
    expectStatus('contrats sans jeton -> 401', await request('GET', '/Contract'), 401)
    expectStatus('templates sans jeton -> 401', await request('GET', '/Template'), 401)
    expectStatus('jeton invalide -> 401', await request('GET', '/Contract', { token: 'abc' }), 401)

    console.log('\n[2] Inscription et connexion')
    const clientName = 'client_' + RUN
    const clientB = 'clientb_' + RUN
    const provName = 'prov_' + RUN
    const pwd = 'Passw0rd!'
    expectStatus('inscription client -> 201', await request('POST', '/auth/register', { body: { username: clientName, password: pwd, role: 'client' } }), 201)
    expectStatus('inscription 2e client -> 201', await request('POST', '/auth/register', { body: { username: clientB, password: pwd, role: 'client' } }), 201)
    expectStatus('inscription fournisseur -> 201', await request('POST', '/auth/register', { body: { username: provName, password: pwd, role: 'fournisseur' } }), 201)
    expectStatus('doublon -> 409', await request('POST', '/auth/register', { body: { username: clientName, password: pwd, role: 'client' } }), 409)
    expectStatus('role admin interdit à l\'inscription -> 400', await request('POST', '/auth/register', { body: { username: 'x_' + RUN, password: pwd, role: 'admin' } }), 400)
    expectStatus('role legal interdit à l\'inscription -> 400', await request('POST', '/auth/register', { body: { username: 'y_' + RUN, password: pwd, role: 'legal' } }), 400)
    expectStatus('mot de passe trop court -> 400', await request('POST', '/auth/register', { body: { username: 'z_' + RUN, password: '1', role: 'client' } }), 400)
    expectStatus('mauvais mot de passe -> 401', await request('POST', '/auth/login', { body: { username: clientName, password: 'faux' } }), 401)
    expectStatus('utilisateur inconnu -> 401', await request('POST', '/auth/login', { body: { username: 'inconnu_' + RUN, password: pwd } }), 401)

    const login = async (username, password) => {
        const r = await request('POST', '/auth/login', { body: { username, password } })
        return r.status === 200 ? r.body : null
    }
    const client = await login(clientName, pwd)
    const clientBSession = await login(clientB, pwd)
    const prov = await login(provName, pwd)
    const legal = LEGAL_PASSWORD ? await login('legal', LEGAL_PASSWORD) : null
    const admin = ADMIN_PASSWORD ? await login('admin', ADMIN_PASSWORD) : null
    check('connexion client (rôle client)', client && client.user.role === 'client')
    check('connexion fournisseur (rôle fournisseur)', prov && prov.user.role === 'fournisseur')
    check('connexion legal (compte seed)', legal && legal.user.role === 'legal', 'définir LEGAL_PASSWORD')
    check('connexion admin (compte seed)', admin && admin.user.role === 'admin', 'définir ADMIN_PASSWORD')
    if (!client || !prov || !legal || !admin || !clientBSession) {
        console.log('\nComptes manquants : arrêt du scénario.')
        process.exit(1)
    }
    const me = await request('GET', '/auth/me', { token: client.token })
    check('/auth/me renvoie le bon rôle', me.status === 200 && me.body.user.role === 'client')
    const listUsers = await request('GET', '/auth/users', { token: admin.token })
    check('admin liste les utilisateurs', listUsers.status === 200 && listUsers.body.length >= 4)
    check('la liste ne contient aucun mot de passe', listUsers.body.every(u => !('password' in u)))
    expectStatus('client ne liste pas les utilisateurs -> 403', await request('GET', '/auth/users', { token: client.token }), 403)

    console.log('\n[3] Workflow de contrat : brouillon -> fournisseur -> legal -> signé')
    const providers = await request('GET', '/Contract/providers', { token: client.token })
    const provId = providers.body && (providers.body.find(p => p.username === provName) || {})._id
    check('le client voit la liste des fournisseurs', !!provId)
    expectStatus('fournisseur ne crée pas de contrat -> 403', await request('POST', '/Contract', { token: prov.token, body: { title: 'x' } }), 403)
    expectStatus('legal ne crée pas de contrat -> 403', await request('POST', '/Contract', { token: legal.token, body: { title: 'x' } }), 403)
    expectStatus('titre obligatoire -> 400', await request('POST', '/Contract', { token: client.token, body: { description: 'sans titre' } }), 400)

    const created = await request('POST', '/Contract', { token: client.token, body: { title: 'Contrat ' + RUN, description: 'Test', provider: provId } })
    expectStatus('client crée un brouillon -> 201', created, 201)
    const id = created.body && created.body._id
    check('statut initial = draft', created.body && created.body.status === 'draft')

    expectStatus('le fournisseur ne voit pas encore le brouillon (404 sur action)', await request('POST', '/Contract/' + id + '/accept', { token: prov.token }), 404)
    expectStatus('un autre client ne peut pas modifier -> 404', await request('PUT', '/Contract/' + id, { token: clientBSession.token, body: { title: 'piraté' } }), 404)
    expectStatus('un autre client ne peut pas supprimer -> 404', await request('DELETE', '/Contract/' + id, { token: clientBSession.token }), 404)
    const otherList = await request('GET', '/Contract', { token: clientBSession.token })
    check('un autre client ne voit pas ce contrat', otherList.status === 200 && !otherList.body.some(c => c._id === id))

    const edited = await request('PUT', '/Contract/' + id, { token: client.token, body: { title: 'Contrat modifié ' + RUN, description: 'v2', provider: provId } })
    check('client modifie son brouillon', edited.status === 200 && edited.body.title.startsWith('Contrat modifié'))
    expectStatus('legal ne peut pas soumettre -> 404/403', await request('POST', '/Contract/' + id + '/submit', { token: legal.token }), 404)
    expectStatus('accept impossible depuis draft -> 409', await request('POST', '/Contract/' + id + '/accept', { token: client.token }), 409)

    expectStatus('client soumet -> 200', await request('POST', '/Contract/' + id + '/submit', { token: client.token }), 200)
    expectStatus('brouillon verrouillé après soumission (PUT) -> 409', await request('PUT', '/Contract/' + id, { token: client.token, body: { title: 'tard' } }), 409)
    expectStatus('suppression refusée après soumission -> 409', await request('DELETE', '/Contract/' + id, { token: client.token }), 409)
    const provList = await request('GET', '/Contract', { token: prov.token })
    check('le fournisseur voit le contrat soumis', provList.body.some(c => c._id === id && c.status === 'pending_provider'))
    const legalBefore = await request('GET', '/Contract', { token: legal.token })
    check('legal ne voit pas encore le contrat', !legalBefore.body.some(c => c._id === id))

    expectStatus('le client ne peut pas accepter à la place du fournisseur -> 403', await request('POST', '/Contract/' + id + '/accept', { token: client.token }), 403)
    expectStatus('fournisseur accepte -> 200', await request('POST', '/Contract/' + id + '/accept', { token: prov.token }), 200)
    const legalList = await request('GET', '/Contract', { token: legal.token })
    check('legal voit le contrat en attente de revue', legalList.body.some(c => c._id === id && c.status === 'pending_legal'))
    expectStatus('le fournisseur ne peut pas signer -> 403', await request('POST', '/Contract/' + id + '/accept', { token: prov.token }), 403)
    expectStatus('legal approuve -> 200', await request('POST', '/Contract/' + id + '/accept', { token: legal.token }), 200)

    const signed = await request('GET', '/Contract', { token: client.token })
    const signedContract = signed.body.find(c => c._id === id)
    check('statut signé visible côté client', signedContract && signedContract.status === 'signed')
    check('historique complet (4 étapes)', signedContract && signedContract.history.length === 4, signedContract && String(signedContract.history.length))
    expectStatus('legal ne peut pas ouvrir de litige -> 403', await request('POST', '/Contract/' + id + '/dispute', { token: legal.token }), 403)
    expectStatus('client ouvre un litige -> 200', await request('POST', '/Contract/' + id + '/dispute', { token: client.token }), 200)
    expectStatus('plus aucune action depuis disputed -> 409', await request('POST', '/Contract/' + id + '/accept', { token: legal.token }), 409)

    console.log('\n[4] Parcours de refus')
    const c2 = await request('POST', '/Contract', { token: client.token, body: { title: 'A rejeter ' + RUN } })
    expectStatus('soumission sans fournisseur -> 400', await request('POST', '/Contract/' + c2.body._id + '/submit', { token: client.token }), 400)
    await request('PUT', '/Contract/' + c2.body._id, { token: client.token, body: { title: 'A rejeter ' + RUN, provider: provId } })
    await request('POST', '/Contract/' + c2.body._id + '/submit', { token: client.token })
    expectStatus('fournisseur rejette -> 200', await request('POST', '/Contract/' + c2.body._id + '/reject', { token: prov.token }), 200)
    const rejectedList = await request('GET', '/Contract', { token: client.token })
    check('statut rejeté côté client', rejectedList.body.some(c => c._id === c2.body._id && c.status === 'rejected'))
    const c3 = await request('POST', '/Contract', { token: client.token, body: { title: 'A supprimer ' + RUN } })
    expectStatus('client supprime son brouillon -> 204', await request('DELETE', '/Contract/' + c3.body._id, { token: client.token }), 204)

    console.log('\n[5] Admin')
    const adminContracts = await request('GET', '/Contract', { token: admin.token })
    check('admin voit tous les contrats', adminContracts.status === 200 && adminContracts.body.some(c => c._id === id))
    expectStatus('admin ne peut pas signer à la place de legal -> 404/403', await request('POST', '/Contract/' + c2.body._id + '/accept', { token: admin.token }), 409)
    const tpl = await request('POST', '/Template', { token: admin.token, body: { title: 'Modèle ' + RUN, Description: 'desc', category: 'Test' } })
    expectStatus('admin crée un modèle -> 201', tpl, 201)
    expectStatus('client ne crée pas de modèle -> 403', await request('POST', '/Template', { token: client.token, body: { title: 'x' } }), 403)
    expectStatus('legal ne crée pas de modèle -> 403', await request('POST', '/Template', { token: legal.token, body: { title: 'x' } }), 403)
    const tplRead = await request('GET', '/Template', { token: client.token })
    check('client peut lire les modèles', tplRead.status === 200 && Array.isArray(tplRead.body))
    expectStatus('client ne supprime pas un modèle -> 403', await request('DELETE', '/Template/' + tpl.body._id, { token: client.token }), 403)
    expectStatus('admin supprime le modèle de test', await request('DELETE', '/Template/' + tpl.body._id, { token: admin.token }), 200)

    console.log('\nRésultat : ' + passed + ' réussis, ' + failed + ' échoués')
    if (failed) { console.log('\nÉchecs :\n - ' + failures.join('\n - ')); process.exit(1) }
})().catch(e => { console.error('Erreur du scénario :', e.message); process.exit(1) })
