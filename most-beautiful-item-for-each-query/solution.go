
import (
	"sort"
)

func maximumBeauty(items [][]int, queries []int) []int {
	// Map to store maximum beauty for each unique price
	priceToMaxBeauty := make(map[int]int, len(items))
	for _, item := range items {
		price, beauty := item[0], item[1]
		curMaxBeauty, exists := priceToMaxBeauty[price]
		if !exists {
			priceToMaxBeauty[price] = beauty
			continue
		}
		if beauty > curMaxBeauty {
			priceToMaxBeauty[price] = beauty
		}
	}

	// Extract and sort unique prices
	prices := make([]int, 0, len(priceToMaxBeauty))
	for price := range priceToMaxBeauty {
		prices = append(prices, price)
	}
	sort.Ints(prices)

	// Precompute max beauty till each price
	maxBeautyTillNow := make([]int, 0, len(priceToMaxBeauty))
	maxBeautyTillNow = append(maxBeautyTillNow, priceToMaxBeauty[prices[0]])
	for i := 1; i < len(prices); i++ {
		preMax := maxBeautyTillNow[i-1]
		curMax := priceToMaxBeauty[prices[i]]
		maxBeautyTillNow = append(maxBeautyTillNow, max(preMax, curMax))
	}

	output := make([]int, 0, len(queries))
	for _, q := range queries {
		index := indexToInsert(prices, q)
		// If index is 0, it means all items are more expensive than q, so no valid item is affordable
		if index == 0 {
			output = append(output, 0)
		} else {
			// If index > 0, max beauty of items affordable with price <= q is in maxBeautyTillNow[index-1]
			output = append(output, maxBeautyTillNow[index-1])
		}
	}

	return output
}

func indexToInsert(prices []int, price int) int {
	left := 0
	right := len(prices) - 1
	for left <= right {
		mid := left + (right-left)/2
		if prices[mid] <= price {
			left = mid + 1
		} else {
			right = mid - 1
		}
	}
	return left
}
