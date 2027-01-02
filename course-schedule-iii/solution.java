class Solution {
    public int scheduleCourse(int[][] courses) {

        //sort by deadline if equal then sort by duration
        Arrays.sort(courses, new Comparator<int[]>(){

            @Override
            public int compare(int[] a ,int[] b){

                return (a[1] == b[1]) ? (a[0]-b[0]) : a[1] -b[1];
            }
        });

        int time =0;
        int count =0;
        PriorityQueue<Integer> pq = new PriorityQueue<>(Collections.reverseOrder());

        for(int[] i : courses)
        {
             // if time + duration <= deadline
            if(time+i[0] <= i[1])
            {
                time+=i[0];
                count++;
                pq.offer(i[0]);
            }
            else
            {
                //remove course with max duration if its greater then duration of current course

                if(!pq.isEmpty() && i[0] < pq.peek())
                {
                    time -= pq.poll();
                    time+=i[0];
                    pq.offer(i[0]);
                }
            }
        }
        return count;
    }
}
