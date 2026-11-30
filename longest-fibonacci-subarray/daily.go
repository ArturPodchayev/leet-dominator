type Cashier struct {
    n int
    discount float64
    customer int
    prices [201]int
}


func Constructor(n int, discount int, products []int, prices []int) Cashier {
    m := [201]int{}
    for i, v := range products {
        m[v] = prices[i]
    } 
    return Cashier{n, (100 - float64(discount)) / 100, 0, m}
}


func (this *Cashier) GetBill(product []int, amount []int) float64 {
    this.customer += 1
    bill := float64(0)
    for i, v := range product {
        bill += float64(this.prices[v] * amount[i])
    }
    if this.customer != this.n {
        return bill
    }
    this.customer = 0
    return bill * this.discount
}
