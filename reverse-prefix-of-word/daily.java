class Solution {
    public int flipLights(int n, int presses) {
        Set<String> set = new HashSet<>();

        for (int mask = 0; mask < 16; mask++) {
            int cnt = Integer.bitCount(mask);

            if (cnt > presses || (presses - cnt) % 2 != 0)
                continue;

            StringBuilder s = new StringBuilder();

            for (int i = 1; i <= Math.min(n, 6); i++) {
                int on = 1;

                if ((mask & 1) != 0) on ^= 1;
                if ((mask & 2) != 0 && i % 2 == 0) on ^= 1;
                if ((mask & 4) != 0 && i % 2 == 1) on ^= 1;
                if ((mask & 8) != 0 && (i - 1) % 3 == 0) on ^= 1;

                s.append(on == 1 ? '1' : '0');
            }

            set.add(s.toString());
        }

        return set.size();
    }
}
