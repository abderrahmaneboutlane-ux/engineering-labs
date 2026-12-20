import unittest
from calcul import chemin, criticite, floyd

class RouteTests(unittest.TestCase):
    edges = [('A','X',2,1), ('X','B',3,2), ('A','B',10,1)]
    def test_reroute(self):
        self.assertEqual(chemin(self.edges,'A','B',100)[3], ['A','X','B'])
        self.assertEqual(chemin(self.edges,'A','B',100,'X')[3], ['A','B'])
    def test_time_only(self):
        self.assertEqual(chemin(self.edges,'A','B',0)[3], ['A','B'])
    def test_disconnect(self):
        self.assertEqual(criticite(self.edges[:2],['A','B'],['X'],100)[0][0],1)
    def test_algorithms_agree(self):
        for w in range(101):
            for outage in (None,'X'):
                self.assertEqual(chemin(self.edges,'A','B',w,outage)[0],floyd(self.edges,w,outage)['A','B'])
