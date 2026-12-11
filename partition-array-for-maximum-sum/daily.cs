using System;
using System.Runtime.CompilerServices;
using System.Runtime.InteropServices;

public class Solution {
    [MethodImpl(MethodImplOptions.AggressiveOptimization)]
    public bool CanMakeSubsequence(string s, string t) {
        int n = s.Length;
        int m = t.Length;
        if (n > m)
        {
            return false;
        }

        ref char sRef = ref MemoryMarshal.GetReference(s.AsSpan());
        ref char tRef = ref MemoryMarshal.GetReference(t.AsSpan());

        int i = 0;
        int dp0 = 0;

        while (i < n && Unsafe.Add(ref sRef, i) == Unsafe.Add(ref tRef, dp0))
        {
            i++;
            dp0++;
        }

        if (i == n)
        {
            return true;
        }

        int dp1 = dp0 + 1;
        int rem = n - i - 1;
        if (m - dp1 < rem)
        {
            return false;
        }

        int len0 = m - rem - dp0 - 1;
        if (len0 > 0)
        {
            int idx0 = MemoryMarshal.CreateReadOnlySpan(ref Unsafe.Add(ref tRef, dp0 + 1), len0)
                .IndexOf(Unsafe.Add(ref sRef, i));
            dp0 = idx0 >= 0 ? dp0 + idx0 + 2 : m + 1;
        }
        else
        {
            dp0 = m + 1;
        }

        i++;

        for (; i < n; i++)
        {
            rem = n - i - 1;
            if (dp0 > m - rem - 1)
            {
                break;
            }

            char c = Unsafe.Add(ref sRef, i);

            if (dp1 < dp0)
            {
                if (Unsafe.Add(ref tRef, dp1) == c)
                {
                    dp1++;
                }
                else
                {
                    int len1 = dp0 - dp1 - 1;
                    if (len1 > 0)
                    {
                        int idx1 = MemoryMarshal.CreateReadOnlySpan(ref Unsafe.Add(ref tRef, dp1 + 1), len1)
                            .IndexOf(c);
                        dp1 = idx1 >= 0 ? dp1 + idx1 + 2 : dp0 + 1;
                    }
                    else
                    {
                        dp1 = dp0 + 1;
                    }
                }
            }
            else
            {
                dp1 = dp0 + 1;
            }

            if (m - dp1 < rem)
            {
                return false;
            }

            if (Unsafe.Add(ref tRef, dp0) == c)
            {
                dp0++;
            }
            else
            {
                len0 = m - rem - dp0 - 1;
                if (len0 > 0)
                {
                    int idx0 = MemoryMarshal.CreateReadOnlySpan(ref Unsafe.Add(ref tRef, dp0 + 1), len0)
                        .IndexOf(c);
                    dp0 = idx0 >= 0 ? dp0 + idx0 + 2 : m + 1;
                }
                else
                {
                    dp0 = m + 1;
                }
            }
        }

        for (; i < n; i++)
        {
            rem = n - i - 1;
            if (m - dp1 <= rem)
            {
                return false;
            }

            char c = Unsafe.Add(ref sRef, i);
            if (Unsafe.Add(ref tRef, dp1) == c)
            {
                dp1++;
            }
            else
            {
                int len1 = m - rem - dp1 - 1;
                if (len1 <= 0)
                {
                    return false;
                }

                int idx1 = MemoryMarshal.CreateReadOnlySpan(ref Unsafe.Add(ref tRef, dp1 + 1), len1)
                    .IndexOf(c);
                if (idx1 < 0)
                {
                    return false;
                }

                dp1 += idx1 + 2;
            }
        }

        return true;
    }
}
