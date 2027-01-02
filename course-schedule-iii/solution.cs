public class Solution {
    public int ScheduleCourse(int[][] courses) {
        Array.Sort(courses, Comparer<int[]>.Create((a, b) => a[1].CompareTo(b[1])));
        var maxHeap = new PriorityQueue<int, int>(Comparer<int>.Create((a, b) => b.CompareTo(a)));

        var time = 0;
        foreach(var currentCourse in courses)
        {
            var currentCouseDuration = currentCourse[0];
            var currentCourseDeadLine = currentCourse[1];
            maxHeap.TryPeek(out int peekCourseDuration,out int peekCoursePriority);
            if(time + currentCouseDuration <= currentCourseDeadLine)
            {
                time += currentCouseDuration;
                maxHeap.Enqueue(currentCouseDuration, currentCouseDuration);
            } 
            else if(peekCourseDuration > currentCouseDuration)
            {
                time -=peekCourseDuration;
                maxHeap.Dequeue();
                time += currentCouseDuration;
                maxHeap.Enqueue(currentCouseDuration, currentCouseDuration);
            }
        }

        return maxHeap.Count;
    }
}
