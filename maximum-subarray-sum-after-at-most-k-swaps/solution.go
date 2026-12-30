package main

import (
	"container/heap"
)

type MaxHeap []int

func (h MaxHeap) Len() int            { return len(h) }
func (h MaxHeap) Less(i, j int) bool  { return h[i] > h[j] }
func (h MaxHeap) Swap(i, j int)       { h[i], h[j] = h[j], h[i] }
func (h *MaxHeap) Push(x interface{}) { *h = append(*h, x.(int)) }
func (h *MaxHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[:n-1]
	return x
}

type MinHeap []int

func (h MinHeap) Len() int            { return len(h) }
func (h MinHeap) Less(i, j int) bool  { return h[i] < h[j] }
func (h MinHeap) Swap(i, j int)       { h[i], h[j] = h[j], h[i] }
func (h *MinHeap) Push(x interface{}) { *h = append(*h, x.(int)) }
func (h *MinHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[:n-1]
	return x
}

func max(a, b int64) int64 {
	if a > b {
		return a
	}
	return b
}

func maxSum(nums []int, k int) int64 {
	n := len(nums)

	ans := int64(-1e18)

	if k == 0 || n == 1 {
		var sm int64
		for _, x := range nums {
			sm += int64(x)
			ans = max(ans, sm)
			if sm < 0 {
				sm = 0
			}
		}
		return ans
	}

	cnt := 0
	var curNonNegSum int64

	pref := make([]int64, n+1)

	for i := 0; i < n; i++ {
		if nums[i] >= 0 {
			curNonNegSum += int64(nums[i])
		} else {
			cnt++
		}

		pref[i+1] = pref[i] + int64(nums[i])

		if int64(nums[i]) > ans {
			ans = int64(nums[i])
		}
	}

	if cnt <= k {
		return curNonNegSum
	}

	dp := make([][]int64, n)
	for i := range dp {
		dp[i] = make([]int64, n)
	}

	for i := 0; i < n; i++ {
		h := &MaxHeap{}
		heap.Init(h)

		var sm int64

		for j := i; j < n; j++ {
			if nums[j] >= 0 {
				dp[i][j] = sm
				continue
			}

			if h.Len() < k {
				heap.Push(h, nums[j])
				sm += int64(nums[j])
			} else if (*h)[0] > nums[j] {
				sm -= int64((*h)[0])
				heap.Pop(h)
				heap.Push(h, nums[j])
				sm += int64(nums[j])
			}
		}
	}

	for i := 0; i < n; i++ {
		h := &MinHeap{}
		heap.Init(h)

		var sm int64

		for j := 0; j < i; j++ {
			if nums[j] < 0 {
				continue
			}

			if h.Len() < k {
				heap.Push(h, nums[j])
				sm += int64(nums[j])
			} else if (*h)[0] < nums[j] {
				sm -= int64((*h)[0])
				heap.Pop(h)
				heap.Push(h, nums[j])
				sm += int64(nums[j])
			}
		}

		for j := n - 1; j > i; j-- {
			cur := pref[j+1] - pref[i]
			cur -= dp[i][j]
			cur += sm

			ans = max(ans, cur)

			if nums[j] < 0 {
				continue
			}

			if h.Len() < k {
				heap.Push(h, nums[j])
				sm += int64(nums[j])
			} else if (*h)[0] < nums[j] {
				sm -= int64((*h)[0])
				heap.Pop(h)
				heap.Push(h, nums[j])
				sm += int64(nums[j])
			}

			if h.Len() > 0 {
				ans = max(ans, sm)
			}
		}
	}

	return ans
}
