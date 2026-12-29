class Solution {
public:

//standard template for topological sort
        // vector<vector<int>> adj(n);

        // for(auto& e : edges){
        //     int u = e[0];
        //     int v = e[1];

        //     adj[u].push_back(v);
        // }

        // vector<int> indegree(n,0);

        // for(int u = 0 ; u < n ; u++){
        //     for(auto& u : v){
        //         indegree[v]++;
        //     }
        // }

        // queue<int> q;

        // for(int i = 0 ; i < n ;i++){
        //     if(indegree[i] == 0)
        //     q.push(i);
        // }

        // while(!q.empty()){
        //     auto node = q.front();
        //     q.pop();


        //     for(auto& neig : adj[node]){
        //         indegree[neig]--;

        //         if(indegree[neig] == 0)
        //         q.push(neig);
        //     }
        // }

int N;
vector<int> dp;
    int solve(vector<vector<int>>& adj,vector<int>& indegree,vector<int>& score,int mask){
        //base case
        if(mask == (1<<N) - 1)
        return 0;

        if(dp[mask] != -1)
        return dp[mask];

        int position =__builtin_popcount(mask) + 1;//count no of set bit in the mask and helps us to determine the position

        int maxprofit = INT_MIN;

        for(int node = 0 ; node < N ; node++){
            if(mask & ( 1 << node))
            continue; //already visisted node

            if(indegree[node] != 0)
            continue;

            for(auto child : adj[node]){
                indegree[child]--;
            }

            maxprofit = max(maxprofit,score[node]*position + solve(adj,indegree,score,mask | (1 << node)));

            for(auto child : adj[node]){
                indegree[child]++;
            }

        }
        return dp[mask] = maxprofit;
    }    

    int maxProfit(int n, vector<vector<int>>& edges, vector<int>& score) {
        //brute force -> generate all possible valid topological order in DAG using backtracking and then calculate the maximum score obtained
        //creating an adjaceny list

        vector<vector<int>> adj(n);

        for(auto& e : edges){
            int u = e[0];
            int v = e[1];

            adj[u].push_back(v);
        }

        vector<int> indegree(n,0);

        for(int u = 0 ; u < n ; u++){
            for(auto& v : adj[u]){
                indegree[v]++;
            }
        }
        N = n;
       dp.assign(1<<n,-1);
        return solve(adj,indegree,score,0);

    }
};
