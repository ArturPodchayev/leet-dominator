class Solution {
public:
    void bfs(vector<vector<int>>& land, int i,int j,int m,int n,int& ti,int& tj){
        
        queue<pair<int,int>>q;
        land[i][j] = 0;
        q.push({i,j});

        while(!q.empty()){
            pair<int,int>curr = q.front();
            q.pop();
            int r = curr.first;
            int c = curr.second;

            ti = max(ti,r);
            tj = max(tj,c);

            if(r-1>=0 && land[r-1][c]==1){
                land[r-1][c] = 0;
                q.push({r-1,c});
            }

            if(r+1<n && land[r+1][c]==1){
                land[r+1][c] = 0;
                q.push({r+1,c});
            }

            if(c-1>=0 && land[r][c-1]==1){
                land[r][c-1] = 0;
                q.push({r,c-1});
            }

            if(c+1<m && land[r][c+1]==1){
                land[r][c+1] = 0;
                q.push({r,c+1});
            }

        }
        
    }
    vector<vector<int>> findFarmland(vector<vector<int>>& land) {
        int n = land.size();
        int m = land[0].size();

        vector<vector<int>>ans;

        //Non - BFS Approach

        for(int i=0;i<n;i++){
            for(int j=0;j<m;j++){
                if(land[i][j]==1){
                    int r = i;
                    int c = j;

                    while(r < n && land[r][c]==1){
                        r++;
                    }
                    r--;
                    while(c < m && land[r][c]==1){
                        c++;
                    }
                    c--;

                    vector<int>temp;
                    temp.push_back(i);
                    temp.push_back(j);
                    temp.push_back(r);
                    temp.push_back(c);
                    ans.push_back(temp);

                    for(int ti=i;ti<=r;ti++){
                        for(int tj=j;tj<=c;tj++){
                            land[ti][tj] = 0;
                        }
                    }
                }
            }
        }

            //BFS - Approach

        // for(int i = 0;i<n;i++){
        //     for(int j=0;j<m;j++){
        //         if(land[i][j]==1){
        //             vector<int>temp;
        //             int ti = i;
        //             int tj = j;
        //             bfs(land,i,j,m,n,ti,tj);
        //             temp.push_back(i);
        //             temp.push_back(j);
        //             temp.push_back(ti);
        //             temp.push_back(tj);
        //             ans.push_back(temp);
        //         }
        //     }
        // }


        return ans;
    }
};
