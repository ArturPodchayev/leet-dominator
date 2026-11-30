class Cashier:

    def __init__(self, n: int, discount: int, products: list[int], prices: list[int]):
        self.n, self.cnt, self.disc = n, 0, (1.0 -discount/100.0)
        self.prod = {p: prices[i]  for i,p in enumerate(products)}
        

    def getBill(self, product: list[int], amount: list[int]) -> float:
        self.cnt += 1
        tot   = sum(self.prod[p]*amount[i] for i,p in enumerate(product))
        return  tot if self.cnt % self.n  else  tot*self.disc
        


# Your Cashier object will be instantiated and called as such:
# obj = Cashier(n, discount, products, prices)
# param_1 = obj.getBill(product,amount)
