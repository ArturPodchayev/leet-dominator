#include <bits/stdc++.h>

using namespace std;

#define vi vector<int>
#define all(x) x.begin(), x.end()
#define f(i,a,b) for(int i = a; i < b; ++i)
#define pb push_back
#define lb lower_bound

class SegTree{
private:
    vi tree;
    int sz;

    void update(int node,int l,int r,int idx){
        if(l==r){
            tree[node]++;
            return;
        }

        int mid=(l+r)>>1;
        if(idx<=mid)update(node<<1,l,mid,idx);
        else update(node<<1|1,mid+1,r,idx);
        tree[node]=tree[node<<1]+tree[node<<1|1];
    }

    int query(int node,int l,int r,int ql,int qr){
        if(ql>r||l>qr)return 0;
        if(ql<=l&&r<=qr)return tree[node];

        int mid=(l+r)>>1;
        return query(node<<1,l,mid,ql,qr)+query(node<<1|1,mid+1,r,ql,qr);
    }

public:
    SegTree(int n){
        sz=1;
        while(sz<n)sz<<=1;
        tree.assign(sz<<1,0);
    }

    void update(int idx){
        update(1,0,sz-1,idx);
    }

    int query(int l){
        return query(1,0,sz-1,l,sz-1);
    }
};

class Solution {
public:
    vector<int> resultArray(vector<int>& nums) {
        vi c = nums;
        sort(all(c));
        c.erase(unique(all(c)),c.end());
        vi n1,n2;
        SegTree st1(c.size()),st2(c.size());
        n1.pb(nums[0]);
        st1.update(lb(all(c),nums[0])-c.begin());
        n2.pb(nums[1]);
        st2.update(lb(all(c),nums[1])-c.begin());
        f(i,2,nums.size()){
            int v=lb(all(c),nums[i])-c.begin();
            int v1=st1.query(v+1);
            int v2=st2.query(v+1);
            if(v1>v2){
                n1.pb(nums[i]);
                st1.update(v);
            } else if(v1<v2){
                n2.pb(nums[i]);
                st2.update(v);
            } else {
                if(n1.size() > n2.size()){
                    n2.pb(nums[i]);
                    st2.update(v);
                } else {
                    n1.pb(nums[i]);
                    st1.update(v);
                }
            }
            int d=0;
        }
        f(i,0,n2.size()) n1.pb(n2[i]);
        return n1;
    }
};
