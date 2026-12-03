---
layout: post
title: "Convex Hull Trick"
subtitle: "convex-hull-trick"
categories: computer-science
tags: algorithms
---

* this unordered seed list will be replaced by the toc
{:toc}

## Introduction

The **convex hull trick(CHT)** maintains a finite family of affine functions and answers minimum-value queries.
For a finite index set $J$ and $m_j,b_j\in\mathbb{R}$, put:

\\[
\mathcal{F}=\Set{\ell_j\mid j\in J},\qquad \ell_j(x)=m_jx+b_j
\\]

<!--more-->

For $\mathcal{F}\ne\emptyset$, a query returns:

\\[
Q_{\mathcal{F}}(x)=\min_{\ell\in\mathcal{F}}\ell(x)\qquad(x\in\mathbb{R})
\\]

A typical dynamic programming transition is:

\\[
D_i=c_i+\min_{0\le j<i}(m_jx_i+b_j)
\\]

The coefficients $m_j,b_j$ may depend on the already computed state $D_j$.
Query at $x_i$ before inserting the line for state $i$.

## Explanation

### Lower Envelope

Let $P=\Set{(m_j,b_j)\mid \ell_j\in\mathcal{F}}$.
Since a linear functional has the same minimum over a finite set and its convex hull:

\\[
Q_{\mathcal{F}}(x)
=\min_{(m,b)\in P}\langle(m,b),(x,1)\rangle
=\min_{(m,b)\in\operatorname{conv}(P)}\langle(m,b),(x,1)\rangle
\\]

Thus only the relevant boundary of the coefficient hull is needed.
In the original $(x,y)$-plane, we maintain the **lower envelope** of the lines, a concave piecewise-linear function.
Maximum queries follow by negating the functions and the answer.

Assume that slopes arrive in nonincreasing order:

\\[
m_0\ge m_1\ge\cdots
\\]

For equal slopes, retain only the smaller intercept.
Hence the retained slopes are strictly decreasing.
For two retained lines $\ell_a,\ell_b$ with $m_a>m_b$, put:

\\[
t(a,b)=\frac{b_b-b_a}{m_a-m_b},\qquad
\ell_b(x)\le\ell_a(x)\iff x\ge t(a,b)
\\]

### Insertion

Let three consecutive lines have $m_a>m_b>m_c$.
The middle line can be useful only between the adjacent intersections.
When only the minimum value is required, discard it if:

\\[
t(a,b)\ge t(b,c)
\\]

Since both denominators are positive, this is equivalent to:

\\[
(b_b-b_a)(m_b-m_c)\ge(b_c-b_b)(m_a-m_b)
\\]

Thus we can compare intersections without division.
When inserting $\ell_c$, repeatedly remove the last line while this condition holds, then append $\ell_c$.
The intersections between consecutive retained lines are strictly increasing.

### Query

Write the retained lines as $H=(\ell_{h_0},\ldots,\ell_{h_{k-1}})$.
For fixed $x$, their values decrease and then increase.
Therefore binary search using adjacent comparisons finds:

\\[
Q_{\mathcal{F}}(x)=\min_{0\le r<k}\ell_{h_r}(x)
\\]

If query coordinates are also nondecreasing, maintain a pointer $p$.
Advance it while:

\\[
\ell_{h_{p+1}}(x)\le\ell_{h_p}(x)
\\]

Once the next line is better, it remains better at every larger query coordinate.
If an insertion removes the pointed-to line, move $p$ to the last remaining index after insertion.

The visualizer below accepts lines in any slope order and rebuilds the hull after each insertion.
Queries use binary search, so their coordinates may also be arbitrary.

<!-- feed-visualizer:start -->
{% include_relative includes/convex-hull-trick.html %}
<!-- feed-visualizer:end -->

If all lines are known in advance, they may first be sorted by slope.
In an online DP, this sorting is valid only if it preserves which states are available at each query.
Arbitrary slope insertion can also be handled by a dynamic hull or a Li Chao tree.

## Proof of Correctness

First, we justify the removal condition.

_Proof._
Suppose $t(a,b)\ge t(b,c)$.
If $x<t(a,b)$, then $\ell_a(x)<\ell_b(x)$.
If $x\ge t(a,b)$, then $x\ge t(b,c)$, so $\ell_c(x)\le\ell_b(x)$.
Thus:

\\[
\min(\ell_a(x),\ell_c(x))\le\ell_b(x)\qquad(x\in\mathbb{R})
\\]

Deleting $\ell_b$ preserves the lower envelope, including at ties.
The same remains true after inserting more lines.
Repeated removal leaves strictly increasing adjacent intersections and preserves the minimum of every inserted line.

---

Let $t_r=t(h_r,h_{r+1})$.
Then:

\\[
\ell_{h_{r+1}}(x)-\ell_{h_r}(x)
=(m_{h_{r+1}}-m_{h_r})(x-t_r)
\\]

Since $t_r$ increases with $r$ and $m_{h_{r+1}}-m_{h_r}<0$,
the differences are nonpositive before the minimum and positive afterward.
Hence the binary search returns a minimum.

For nondecreasing queries, a line passed by the pointer cannot become better than its successor later.
New lines have smaller slopes and are appended at the right end.
If an insertion deletes the current pointer position, its replacement at the last index is a valid starting position:
the deleted suffix is pointwise dominated by the retained hull and the new line.
Thus advancing the pointer again gives the minimum.

## Complexity

Let $N$ be the number of insertions and $Q$ the number of queries.
Every line is appended once and removed from the back at most once, so all insertions take $O(N)$ time.
The memory usage is $O(N)$.

Binary search takes $O(\log N)$ time per query, giving:

\\[
O(N+Q\log N)
\\]

For nondecreasing queries, pointer advances are amortized $O(1)$.
Each backward adjustment is caused by deleted lines and is charged to those deletions.
Thus all pointer movements and insertions take:

\\[
O(N+Q)
\\]

If offline slope sorting is needed, add $O(N\log N)$ time.
These bounds assume constant-time arithmetic.

## Code

The following implementation accepts nonincreasing slopes.
`query` permits arbitrary query coordinates; `query_monotone` requires nondecreasing coordinates across its calls.
The cross products and evaluations are assumed to fit signed 128-bit integers.

```cpp
using ll = long long;
using i128 = __int128;

struct Line {
    ll m, b;

    i128 eval(ll x) const {
        return (i128)m * x + b;
    }
};

struct CHT {
    vector<Line> hull;
    int ptr = 0;

    static bool redundant(const Line& a, const Line& b, const Line& c) {
        return ((i128)b.b - a.b) * ((i128)b.m - c.m)
            >= ((i128)c.b - b.b) * ((i128)a.m - b.m);
    }

    void add(ll m, ll b) {
        assert(hull.empty() || hull.back().m >= m);
        Line line{m, b};
        if(!hull.empty() && hull.back().m == m) {
            if(hull.back().b <= b) return;
            hull.pop_back();
        }
        while(hull.size() >= 2 &&
              redundant(hull[hull.size() - 2], hull.back(), line)) {
            hull.pop_back();
        }
        hull.push_back(line);
        ptr = min(ptr, (int)hull.size() - 1);
    }

    i128 query(ll x) const {
        assert(!hull.empty());
        int l = 0, r = (int)hull.size() - 1;
        while(l < r) {
            int m = (l + r) >> 1;
            if(hull[m + 1].eval(x) <= hull[m].eval(x)) l = m + 1;
            else r = m;
        }
        return hull[l].eval(x);
    }

    i128 query_monotone(ll x) {
        assert(!hull.empty());
        while(ptr + 1 < (int)hull.size() &&
              hull[ptr + 1].eval(x) <= hull[ptr].eval(x)) {
            ptr++;
        }
        return hull[ptr].eval(x);
    }
};
```

## Applications

For example:

\\[
\begin{align\*}
D_i&=\min_{0\le j<i}\left(D_j+(a_i-a_j)^2+C\right) \nl
&=a_i^2+C+\min_{0\le j<i}\left((-2a_j)a_i+D_j+a_j^2\right).
\end{align\*}
\\]

Use $m_j=-2a_j$, $b_j=D_j+a_j^2$, and $x_i=a_i$.
If $a_i$ is nondecreasing, slopes are nonincreasing and queries are nondecreasing, so all states can be computed in $O(N)$ time.
An application with both monotonicities also appears in the [mBIT official editorial](https://mbit.mbhs.edu/archive/2021s/advanced_editorial.pdf).

* DP transitions of the form $A_i+\min_j(B_jC_i+D_j)$
* Lower-envelope queries on affine functions
* Quadratic-cost transitions after expansion
