def bit_pos():
    n = 0
    while True:
        n0 = n
        while n0 > 0:
            bit = n0 & (-n0)
            n0 ^= bit
            yield bit.bit_length()-1
        n += 1


def naive(lo, hi, modulo):
    return pow(2, sum(itertools.islice(bit_pos(), lo, hi+1)), modulo)
