from heapq import heappush, heappop


def chemin(routes, debut, fin, poids, panne=None):
    """Dijkstra sur un coût en points, avec exclusion éventuelle d'un site."""
    adj = {}
    for a, b, c, h in routes:
        if panne not in (a, b):
            adj.setdefault(a, []).append((b, c, h))
    file = [(0, debut, 0, 0, [debut])]
    vus = set()
    while file:
        score, a, cout, heures, trajet = heappop(file)
        if a in vus:
            continue
        vus.add(a)
        if a == fin:
            return score, cout, heures, trajet
        for b, c, h in adj.get(a, []):
            if b not in vus:
                valeur = poids * c + (100 - poids) * 10 * h
                heappush(file, (score + valeur, b, cout + c, heures + h, trajet + [b]))


def floyd(routes, poids, panne=None):
    """Floyd-Warshall calcule les distances entre tous les sites."""
    sites = {s for a,b,_,_ in routes for s in (a,b)}
    d = {(a,b): 0 if a==b else float("inf") for a in sites for b in sites}
    for a,b,c,h in routes:
        if panne not in (a,b):
            d[a,b] = min(d[a,b], poids*c + (100-poids)*10*h)
    for k in sites:
        for a in sites:
            for b in sites:
                d[a,b] = min(d[a,b], d[a,k]+d[k,b])
    return d


def criticite(routes, depots, plateformes, poids):
    base = floyd(routes,poids)
    bilan = []
    for p in plateformes:
        distances = floyd(routes,poids,p)
        pertes = hausse = 0
        for a in depots:
            for b in depots:
                if a==b or base[a,b]==float("inf"):
                    continue
                if distances[a,b]==float("inf"):
                    pertes += 1
                else:
                    hausse += distances[a,b]-base[a,b]
        bilan.append((pertes, hausse/100, p))
    return sorted(bilan, reverse=True)
