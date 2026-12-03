---
layout: post
title: "PS: Segment Tree Beats"
subtitle: "ps-segment-tree-beats"
categories: computer-science
tags: problem-solving
---

These problems apply segment tree beats to range updates and queries, starting with range caps and queries for the maximum and sum.

<!--more-->

* this unordered seed list will be replaced by the toc
{:toc}

\\[
\operatorname{Beats}=
\Big( X, (\mathcal{S}, \oplus, e_\mathcal{S}), \Phi, \mathcal{T},
(\mathcal{L}, \odot, e_\mathcal{L}), \rho, C, \Psi \Big)
\\]

We use the notation of [**segment tree beats**](/computer-science/segment-tree-beats.html).
Let $N$ be the array size, $M$ the total number of operations, and $h=\max(1,\lceil\log_2N\rceil)$.
The action and converted update are written as:

\\[
\rho:\mathcal{L}\to\operatorname{End}(\mathcal{S}),\qquad
\lambda_l=\rho(l),\qquad
\widehat{\mathcal{T}}(T,s)=\lambda_{C(T,s)}(s)
\\]

The empty-sequence conventions are:

\\[
\Phi(\varepsilon)=e_\mathcal{S},\qquad
\sum\emptyset=0,\qquad
\min\emptyset=+\infty,\qquad \max\emptyset=-\infty
\\]

Write $a_i$ for the current numerical value of the $i$-th point state and $I_v=[l_v:r_v]$ for the interval of node $v$.
A superscript $(t)$ denotes the state after $t$ operations, including the initial state $t=0$.
All potentials below refer to the logical values after pending updates.
In every construction, put $C(T,e_\mathcal{S})=e_\mathcal{L}$.
When an absorbing state $\bot$ is used, conversion at $\bot$ is undefined.

## [[BOJ 17474] 수열과 쿼리 26](https://www.acmicpc.net/problem/17474)

### Task

For a given integer array $A$, perform the following operations on $[l:r]$:

- $A_i\gets\min(A_i,y)$.
- Compute $\max_{l\le i\le r}A_i$.
- Compute $\sum_{i=l}^r A_i$.

### Solution

Take:

\\[
X=\mathbb{Z},\qquad
U_y(a)=\min(a,y),\qquad
\mathcal{T}=\Set{U_y\mid y\in\mathbb{Z}}
\\]

For a nonempty sequence $A\in X^\ast$, define:

\\[
\begin{align\*}
\Phi(A)&=(n,\Sigma,M_2,M_1,c_M), \nl
n&=\abs{A},\qquad \Sigma=\sum_{i=1}^n A_i,\qquad M_1=\max_{1\le i\le n}A_i, \nl
M_2&=\max\left(\Set{A_i\mid 1\le i\le n,\ A_i<M_1}\cup\\{-\infty\\}\right), \nl
c_M&=\card{\Set{i\in[1:n]\mid A_i=M_1}}.
\end{align\*}
\\]

The empty summary is $e_\mathcal{S}=(0,0,-\infty,-\infty,0)$.
Set $\Phi(\varepsilon)=e_\mathcal{S}$.
For nonempty regular summaries $E,F$, write $E\oplus F=(n,\Sigma,M_2,M_1,c_M)$, where:

\\[
\begin{align\*}
n&=n(E)+n(F),\qquad \Sigma=\Sigma(E)+\Sigma(F),\qquad M_1=\max(M_1(E),M_1(F)), \nl
c_M&=\sum_{G\in\\{E,F\\}}\[M_1(G)=M_1\]c_M(G), \nl
M_2&=\max\left(\\{M_2(E),M_2(F)\\}\cup
\Set{M_1(G)\mid G\in\\{E,F\\},\ M_1(G)<M_1}\right).
\end{align\*}
\\]

If $y\ge M_1$, nothing changes.
If $M_2<y<M_1$, only the maximum class changes, so:

\\[
\widehat{\mathcal{T}}(U_y,s)
=\left(n,\Sigma+c_M(y-M_1),M_2,y,c_M\right)
\\]

Otherwise, we recurse into the children.
The inequality $M_2<y$ is strict: when $y=M_2$, the two largest classes merge,
and the new maximum count cannot be obtained from $c_M$ alone.

To express this as an endomorphic lazy action, record a coefficient for each allowed input value.
For a set $J$ and a coefficient $k$, write:

\\[
(J,k):=J\times\\{k\\}
\\]

Thus $(J,k)$ records that inputs in $J$ receive coefficient $k$.
A tag is the graph of a partial coefficient function; records with the same graph are the same tag.
In this problem, the coefficient is the displacement $d$, acting by $a\mapsto a+d$.
Put:

\\[
\mathcal{S}_0=\Phi(\mathbb{Z}^\ast),\qquad
\mathcal{S}=\mathcal{S}_0\sqcup\\{\bot\\},\qquad
\overline{\mathbb{Z}}=\mathbb{Z}\cup\\{-\infty,+\infty\\},\qquad
I_b=\Set{a\in\mathbb{Z}\mid a\le b}
\\]

The tag set is:

\\[
\begin{align\*}
\mathcal{L}
&=\Set{(I_b,0)\mid b\in\overline{\mathbb{Z}}} \nl
&\quad{}\cup
\Set{(I_b,0)\cup(\\{u\\},v-u)\mid
b\in\overline{\mathbb{Z}},\ u,v\in\mathbb{Z},\ b<v\le u}.
\end{align\*}
\\]

The interval $I_b$ remains fixed, while the isolated input $u$, when present, moves to $v$.
The condition $b<v\le u$ keeps its output strictly above the fixed interval.
The identity and empty-domain tag are:

\\[
e_\mathcal{L}=(\mathbb{Z},0),\qquad 0_\mathcal{L}=\emptyset
\\]

For a tag represented by $(I_b,0)\cup(\\{u\\},v-u)$ and a nonempty regular summary:

\\[
\lambda_l(n,\Sigma,M_2,M_1,c_M)=
\begin{cases}
(n,\Sigma,M_2,M_1,c_M) &; M_1\le b \nl
(n,\Sigma+c_M(v-u),M_2,v,c_M) &; M_1=u,\ M_2\le b \nl
\bot &; \text{otherwise}
\end{cases}
\\]

For a tag $(I_b,0)$, omit the isolated-point case.
Every tag fixes $e_\mathcal{S}$ and $\bot$, with $\bot$ absorbing under merge.
The test accepts exactly when every input belongs to the tag's domain.
The action is then exact, so the absorbing extension gives the endomorphism law.

Composition follows an input through the two coefficient graphs:

\\[
l_2\odot l_1
=\Set{(a,d_1+d_2)\mid
(a,d_1)\in l_1,\ (a+d_1,d_2)\in l_2}
\\]

For pieces $(J_1,d_1)$ and $(J_2,d_2)$, this contributes:

\\[
\bigl(J_1\cap(J_2-d_1),d_1+d_2\bigr),\qquad
J-d:=\Set{a\mid a+d\in J}
\\]

At most one upper isolated point survives.
If the second tag's isolated input has a preimage in the first tag's fixed interval,
the first tag's upper point maps above every allowed input of the second tag and is rejected.
Thus the product is again in $\mathcal{L}$ and has at most two pieces.
Graph composition is associative, and the piece-intersection formula computes it in $O(1)$ time.

Finally, conversion is:

\\[
C(U_y,s)=
\begin{cases}
e_\mathcal{L} &; y\ge M_1 \nl
(I_{M_2},0)\cup(\\{M_1\\},y-M_1) &; M_2<y<M_1 \nl
\text{undefined} &; y\le M_2
\end{cases}
\\]

Every singleton is easy because its second maximum is $-\infty$.
The query answers are simply $M_1$ and $\Sigma$.

### Complexity

Define:

\\[
d_v=\card{\Set{a_i\mid i\in I_v}},\qquad
\Psi=\sum_v(d_v-1)
\\]

At each depth, the sum of node lengths is $N$, so $\Psi_0\le N(h+1)=O(Nh)$.
A fully covered chmin cannot increase $d_v$.
At a hard node, $y\le M_2<M_1$, so at least the two largest classes merge and $d_v$ decreases by at least one.
At a partially covered node, the only possible new value is $y$, so its contribution increases by at most one.

Thus, using $P_t,H_t$ from the algorithm post:

\\[
\Delta\Psi_t\le P_t-H_t,\qquad
\sum_tH_t\le\Psi_0+\sum_tP_t=O(Nh+Mh)
\\]

Therefore the total time complexity is $O((N+M)h)$, with $O(h)$ time per query and $O(N)$ memory.
The distinct counts are only used in the proof.

## [[BOJ 14899] 수열과 쿼리 19](https://www.acmicpc.net/problem/14899)

### Task

For a given integer array $A$, perform the following operations on $[l:r]$:

- $A_i\gets A_i+x$.
- $A_i\gets\lfloor A_i/d\rfloor$, where $d\ge2$.
- Compute $\min_{l\le i\le r}A_i$.
- Compute $\sum_{i=l}^r A_i$.

Division is mathematical floor, including for negative values.

### Solution

Take:

\\[
\begin{align\*}
X&=\mathbb{Z},\qquad A_x(a)=a+x,\qquad F_d(a)=\left\lfloor\frac{a}{d}\right\rfloor, \nl
\mathcal{T}&=\Set{A_x\mid x\in\mathbb{Z}}
\cup\Set{F_d\mid d\in\mathbb{Z},\ d\ge2}.
\end{align\*}
\\]

We store:

\\[
\Phi(A)=(n,\Sigma,m_1,M_1)
=\left(\abs{A},\sum_i A_i,\min_i A_i,\max_i A_i\right)
\\]

The summary monoid is $\mathcal{S}=\Phi(\mathbb{Z}^\ast)$, with:

\\[
e_\mathcal{S}=(0,0,+\infty,-\infty)
\\]

\\[
E\oplus F=
\left(n(E)+n(F),\Sigma(E)+\Sigma(F),\min(m_1(E),m_1(F)),\max(M_1(E),M_1(F))\right)
\\]

Use the tag set $\mathcal{L}=\\{0,1\\}\times\mathbb{Z}$, with $l=(p,q)$.
The cases $p=0$ and $p=1$ represent assignment and addition, respectively.
Their composition and summary action are:

\\[
(p_2,q_2)\odot(p_1,q_1)=(p_2p_1,p_2q_1+q_2),\qquad e_\mathcal{L}=(1,0)
\\]

\\[
\lambda_{(p,q)}(n,\Sigma,m_1,M_1)
=(n,p\Sigma+nq,pm_1+q,pM_1+q)
\\]

For the empty summary, put $\lambda_{(p,q)}(e_\mathcal{S})=e_\mathcal{S}$.
Thus we never evaluate $0\cdot(\pm\infty)$.
Since $p\ge0$, the action distributes over minimum and maximum as well as the length-weighted sum.
Thus these are total endomorphisms.

Addition is converted by $C(A_x,s)=(1,x)$.
For division, define:

\\[
f_d(a)=\left\lfloor\frac{a}{d}\right\rfloor,\qquad
\delta_d(a)=f_d(a)-a
\\]

If $f_d(m_1)=f_d(M_1)$, every element has the same quotient, so the update is an assignment.
Otherwise, if $\delta_d(m_1)=\delta_d(M_1)$, every element changes by the same amount, so the update is an addition.
Indeed:

\\[
f_d(a+1)-f_d(a)\in\\{0,1\\}
\quad\Longrightarrow\quad
\delta_d(a+1)-\delta_d(a)\in\\{-1,0\\}
\\]

Thus equal endpoint displacements force $\delta_d$ to be constant on the whole integer interval $[m_1:M_1]$.
Consequently:

\\[
C(F_d,s)=
\begin{cases}
(0,f_d(m_1)) &; f_d(m_1)=f_d(M_1) \nl
(1,\delta_d(m_1)) &; f_d(m_1)\ne f_d(M_1),\ \delta_d(m_1)=\delta_d(M_1) \nl
\text{undefined} &; \text{otherwise}
\end{cases}
\\]

For example, dividing $\[3,4\]$ by $2$ gives $\[1,2\]$, which is addition by $-2$.
The second case allows us to stop even when the quotients are different.
Every singleton satisfies the assignment case.

In C++, signed integer division truncates toward zero.
For $d>0$, the required quotient is the C++ quotient minus $\[a<0\text{ and }d\nmid a\]$.

### Complexity

Define:

\\[
\begin{align\*}
w_v&=M_1(v)-m_1(v),\qquad W_\ast=\max_{\substack{0\le t\le M\nl v}}w_v^{(t)}, \nl
B&=1+\log_{4/3}(W_\ast+1),\qquad
\Psi=\sum_v\log_{4/3}(w_v+1)
\end{align\*}
\\]

Then $\Psi_0=O(NB)$.
At a hard node, $w\ge2$: width zero admits assignment,
and width one admits either assignment or translation.
After division:

\\[
w^\prime=\left\lfloor\frac{M_1}{d}\right\rfloor
-\left\lfloor\frac{m_1}{d}\right\rfloor
\le\left\lceil\frac{w}{d}\right\rceil
\le\left\lceil\frac{w}{2}\right\rceil
\\]

For $w=2k\ge2$ and $w=2k+1\ge3$, respectively:

\\[
\frac{w^\prime+1}{w+1}\le\frac{k+1}{2k+1}\le\frac34,\qquad
\frac{w^\prime+1}{w+1}\le\frac{k+2}{2k+2}\le\frac34
\\]

Thus every hard node loses at least one potential unit.
Full addition preserves widths, full division cannot increase them,
and each boundary node gains at most $B$.
Therefore:

\\[
\Delta\Psi_t\le BP_t-H_t,\qquad
\sum_tH_t=O(NB+MBh)
\\]

The total time complexity is $O(NB+MBh)$, with $O(h)$ time per query and $O(N)$ memory.
If initial absolute values are at most $V$ and additions have magnitude at most $A$, we may use $W_\ast\le2V+2MA$.

## [[BOJ 17473] 수열과 쿼리 25](https://www.acmicpc.net/problem/17473)

### Task

For an array of $W$-bit nonnegative integers, perform the following operations on $[l:r]$:

- $A_i\gets A_i\mathbin{\&}x$.
- $A_i\gets A_i\mathbin{\vert}x$.
- Compute $\max_{l\le i\le r}A_i$.

Here $W=20$. Put $\Omega=2^W-1$, and take every bitwise complement within these $W$ bits.

### Solution

Take:

\\[
\begin{align\*}
X&=[0:\Omega],\qquad
T_x^\wedge(a)=a\mathbin{\&}x,\qquad T_x^\vee(a)=a\mathbin{\vert}x, \nl
\mathcal{T}&=\Set{T_x^\wedge\mid x\in X}\cup\Set{T_x^\vee\mid x\in X}.
\end{align\*}
\\]

Applying the bitwise operation to the stored maximum is not generally correct.
For example, $\max(1,2)\mathbin{\&}1=0$, but $\max(1\mathbin{\&}1,2\mathbin{\&}1)=1$.
We should determine which bits are uniform throughout the node.

Store:

\\[
\Phi(A)=(n,M_1,B,O)
=\left(\abs{A},\max_i A_i,\bigwedge_i A_i,\bigvee_i A_i\right)
\\]

Then:

\\[
\begin{align\*}
e_\mathcal{S}&=(0,-\infty,\Omega,0), \nl
E\oplus F
&=\left(n(E)+n(F),\max(M_1(E),M_1(F)),B(E)\mathbin{\&}B(F),O(E)\mathbin{\vert}O(F)\right).
\end{align\*}
\\]

The mask $R=O\mathbin{\operatorname{xor}}B$ contains exactly the varying bits.
An OR update forces the bits of $x$ to one; an AND update forces the bits of $\neg x$ to zero.
If every forced bit is uniform, every element changes by the same numerical offset.
Thus the maximum can also be updated by that offset.

The lazy tag set is:

\\[
\mathcal{L}=
\Set{(F,U,V)\in X^3\mid U\mathbin{\&}\neg F=V\mathbin{\&}\neg F=0}
\sqcup\\{z_\mathcal{L}\\}
\\]

For $l=(F,U,V)$, define:

\\[
Y_l=\Set{a\in[0:\Omega]\mid a\mathbin{\&}F=U},\qquad
f_l(a)=(a\mathbin{\&}\neg F)\mathbin{\vert}V
\\]

The mask $F$ specifies the constrained bits, $U$ their required inputs, and $V$ their outputs.
For every allowed $a$:

\\[
f_l(a)=a+V-U
\\]

Put $\mathcal{S}_0=\Phi(X^\ast)$ and $\mathcal{S}=\mathcal{S}_0\sqcup\\{\bot\\}$.
For a nonempty regular summary:

\\[
\lambda_l(n,M_1,B,O)=
\begin{cases}
\bigl(n,M_1+V-U,(B\mathbin{\&}\neg F)\mathbin{\vert}V,
(O\mathbin{\&}\neg F)\mathbin{\vert}V\bigr)
&; B\mathbin{\&}F=O\mathbin{\&}F=U \nl
\bot &; \text{otherwise}
\end{cases}
\\]

As before, $e_\mathcal{S}$ and $\bot$ are fixed.
The test accepts exactly when all represented points belong to $Y_l$,
so the absorbing extension proves the endomorphism law.

The identity and empty-domain action are:

\\[
e_\mathcal{L}=(0,0,0),\qquad
\lambda_{z_\mathcal{L}}(s)=\bot
\quad(s\in\mathcal{S}\_0\setminus\\{e_\mathcal{S}\\})
\\]

For $l_1=(F_1,U_1,V_1)$ followed by $l_2=(F_2,U_2,V_2)$, composition fails exactly when:

\\[
(V_1\mathbin{\operatorname{xor}}U_2)\mathbin{\&}F_1\mathbin{\&}F_2\ne0
\\]

In this case, $l_2\odot l_1=z_\mathcal{L}$.
Otherwise:

\\[
l_2\odot l_1 =
\left(F_1\mathbin{\vert}F_2,\nl
U_1\mathbin{\vert}(U_2\mathbin{\&}\neg F_1),\nl
V_2\mathbin{\vert}(V_1\mathbin{\&}\neg F_2)\right)
\\]

This follows by composing the partial transformation of each bit.
The empty-domain tag is absorbing for composition.
Conversion is:

\\[
\begin{align\*}
C(T_x^\vee,s)&=
\begin{cases}
(x,B\mathbin{\&}x,x) &; R\mathbin{\&}x=0 \nl
\text{undefined} &; \text{otherwise},
\end{cases} \nt
C(T_x^\wedge,s)&=
\begin{cases}
(\neg x,B\mathbin{\&}\neg x,0) &; R\mathbin{\&}\neg x=0 \nl
\text{undefined} &; \text{otherwise}.
\end{cases}
\end{align\*}
\\]

Every leaf has $R=0$, so conversion always succeeds there.

### Complexity

Define:

\\[
\Psi=\sum_v\operatorname{popcount}(O(v)\mathbin{\operatorname{xor}}B(v)),
\qquad \Psi_0\le(2N-1)W
\\]

A full AND/OR update cannot create a varying bit.
At a hard node, at least one varying bit is forced to a constant, reducing its contribution by at least one.
Only boundary nodes may gain potential, by at most $W$ each.
Hence:

\\[
\Delta\Psi_t\le WP_t-H_t,\qquad
\sum_tH_t=O(NW+MWh)
\\]

The total time complexity is $O(NW+MWh)$, with $O(h)$ time per query and $O(N)$ words of memory.
Here all masks fit in one machine word.

## [[BOJ 17476] 수열과 쿼리 28](https://www.acmicpc.net/problem/17476)

### Task

For a positive integer array $A$, perform the following operations on $[l:r]$:

- $A_i\gets A_i+x$, where $x>0$.
- $A_i\gets\left\lfloor\sqrt{A_i}\right\rfloor$.
- Compute $\sum_{i=l}^r A_i$.

### Solution

Take:

\\[
\begin{align\*}
X&=\mathbb{N}_0,\qquad A_x(a)=a+x,\qquad R(a)=\left\lfloor\sqrt{a}\right\rfloor, \nl
\mathcal{T}&=\Set{A_x\mid x\in\mathbb{Z},\ x>0}\cup\\{R\\}.
\end{align\*}
\\]

The summary is:

\\[
\Phi(A)=(n,\Sigma,m_1,M_1)
=\left(\abs{A},\sum_i A_i,\min_i A_i,\max_i A_i\right)
\\]

Let $\Phi_{\mathbb{Z}}$ denote the same formula on integer sequences.
Use:

\\[
\begin{align\*}
\mathcal{S}&=\Phi_{\mathbb{Z}}(\mathbb{Z}^\ast),\qquad
e_\mathcal{S}=(0,0,+\infty,-\infty), \nl
E\oplus F
&=\left(n(E)+n(F),\Sigma(E)+\Sigma(F),\min(m_1(E),m_1(F)),\max(M_1(E),M_1(F))\right).
\end{align\*}
\\]

This extension permits negative translation coefficients while keeping the lazy action total.
The tag monoid and action are:

\\[
\mathcal{L}=\\{0,1\\}\times\mathbb{Z},\qquad
e_\mathcal{L}=(1,0),\qquad
(p_2,q_2)\odot(p_1,q_1)=(p_2p_1,p_2q_1+q_2)
\\]

\\[
\begin{align\*}
\lambda_{(p,q)}(n,\Sigma,m_1,M_1)&=(n,p\Sigma+nq,pm_1+q,pM_1+q), \nl
\lambda_{(p,q)}(e_\mathcal{S})&=e_\mathcal{S}.
\end{align\*}
\\]

Put:

\\[
\delta(a)=R(a)-a
\\]

Since:

\\[
R(a+1)-R(a)\in\\{0,1\\},
\\]

$R$ is nondecreasing and $\delta$ is nonincreasing.
Thus equal endpoint values give an assignment, and equal endpoint displacements give an addition:

\\[
C(R,s)=
\begin{cases}
(0,R(m_1)) &; R(m_1)=R(M_1) \nl
(1,\delta(m_1)) &; R(m_1)\ne R(M_1),\ \delta(m_1)=\delta(M_1) \nl
\text{undefined} &; \text{otherwise}
\end{cases}
\\]

Addition is converted by $C(A_x,s)=(1,x)$.
For example, $\[8,9\]\gets\[2,3\]$ is addition by $-6$.
This is why checking only equal square roots would omit an easy case.
Square-root conversion is left undefined on negative algebraic summaries, which never occur during execution.

The integer square root should be computed exactly.
If a floating-point square root is used for an initial estimate, correct it with integer comparisons before testing the endpoints.

### Complexity

Define:

\\[
\begin{align\*}
w_v&=M_1(v)-m_1(v),\qquad W_\ast=\max_{\substack{0\le t\le M\nl v}}w_v^{(t)}, \nl
B&=1+\log_{3/2}(W_\ast+1),\qquad
\Psi=\sum_v\log_{3/2}(w_v+1)
\end{align\*}
\\]

Consider a hard square-root node, and put $k=R(M_1)-R(m_1)=w^\prime$.
If $k=0$, assignment would apply.
If $k=1$ and $w=1$, translation would apply.
Hence a hard node with $k=1$ has $w\ge2$, giving:

\\[
\frac{w^\prime+1}{w+1}\le\frac23
\\]

For $k\ge2$, write $t=R(m_1)$.
Then:

\\[
M_1\ge(t+k)^2,\qquad m_1\le(t+1)^2-1,\qquad
w\ge2t(k-1)+k^2\ge k^2
\\]

Thus:

\\[
\frac{w^\prime+1}{w+1}\le\frac{k+1}{k^2+1}\le\frac23
\\]

Every hard node loses at least one potential unit.
Full addition preserves width, full square root cannot increase it,
and each boundary node gains at most $B$.
Therefore:

\\[
\Delta\Psi_t\le BP_t-H_t,\qquad
\sum_tH_t=O(NB+MBh)
\\]

The total time complexity is $O(NB+MBh)$, with $O(h)$ time per query and $O(N)$ memory.
If initial values are at most $V$ and additions are at most $A$, we may use $W_\ast\le V+MA$.

## [[BOJ 17477] 수열과 쿼리 29](https://www.acmicpc.net/problem/17477)

### Task

An integer array $A$ and an array $B$, initially $B_i=0$, are given.
Perform the following operations on $[l:r]$:

- $A_i\gets A_i+x$.
- $A_i\gets\max(A_i,y)$.
- $A_i\gets\min(A_i,y)$.
- Compute $\sum_{i=l}^r B_i$.

The change counts are:

\\[
B_i^{(0)}=0,\qquad
B_i^{(t)}=\sum_{u=1}^t\[a_i^{(u)}\ne a_i^{(u-1)}\]
\\]

### Solution

We should retain the number of changes even when several updates cancel.
For example, adding $x\ne0$ and then $-x$ restores the current value, but increases the count by two.
Thus a lazy tag must store both displacement and change count.

The point state includes its value and change count.
Take $X=\mathbb{Z}\times\mathbb{N}_0$, with point updates:

\\[
\begin{align\*}
A_x(a,b)&=(a+x,b+\[x\ne0\]), \nl
L_y(a,b)&=(\max(a,y),b+\[a<y\]), \nl
U_y(a,b)&=(\min(a,y),b+\[a>y\]).
\end{align\*}
\\]

The update family is:

\\[
\mathcal{T}=\Set{A_x\mid x\in\mathbb{Z}}
\cup\Set{L_y\mid y\in\mathbb{Z}}
\cup\Set{U_y\mid y\in\mathbb{Z}}
\\]

For a nonempty numerical sequence $A=(a_1,\ldots,a_n)$, define:

\\[
\begin{align\*}
E(A)&=(n,m_1,m_2,c_m,M_2,M_1,c_M), \nl
n&=\abs{A},\qquad m_1=\min_{1\le i\le n}a_i,\qquad M_1=\max_{1\le i\le n}a_i, \nl
m_2&=\min\left(\Set{a_i\mid 1\le i\le n,\ a_i>m_1}\cup\\{+\infty\\}\right), \nl
M_2&=\max\left(\Set{a_i\mid 1\le i\le n,\ a_i<M_1}\cup\\{-\infty\\}\right), \nl
c_m&=\card{\Set{i\in[1:n]\mid a_i=m_1}},\qquad
c_M=\card{\Set{i\in[1:n]\mid a_i=M_1}}.
\end{align\*}
\\]

The full summary map is:

\\[
\Phi((a_i,b_i)_i)=\left(E((a_i)_i),Q\right),\qquad Q=\sum_i b_i
\\]

For two nonempty extrema summaries $E,F$, define $E\boxplus F=(n,u,u_2,c_u,v_2,v,c_v)$ by:

\\[
\begin{align\*}
n&=n(E)+n(F),\qquad
u=\min(m_1(E),m_1(F)),\qquad v=\max(M_1(E),M_1(F)), \nl
c_u&=\sum_{G\in\\{E,F\\}}\[m_1(G)=u\]c_m(G),\qquad
c_v=\sum_{G\in\\{E,F\\}}\[M_1(G)=v\]c_M(G), \nl
u_2&=\min\left(\\{m_2(E),m_2(F)\\}\cup
\Set{m_1(G)\mid G\in\\{E,F\\},\ m_1(G)>u}\right), \nl
v_2&=\max\left(\\{M_2(E),M_2(F)\\}\cup
\Set{M_1(G)\mid G\in\\{E,F\\},\ M_1(G)<v}\right).
\end{align\*}
\\]

For the empty sequence, put:

\\[
E(\varepsilon)=E_\varepsilon=(0,+\infty,+\infty,0,-\infty,-\infty,0)
\\]

It is the identity for $\boxplus$.
Thus, with $\mathcal{S}_0=\Phi(X^\ast)$:

\\[
\mathcal{S}=\mathcal{S}\_0\sqcup\\{\bot\\},\qquad
e_\mathcal{S}=(E_\varepsilon,0),\qquad
(E,Q)\oplus(F,R)=(E\boxplus F,Q+R)
\\]

and $\bot$ is absorbing.

For an effective chmax, we can update the minimum class alone when $m_1<y<m_2$.
Similarly, an effective chmin is easy when $M_2<y<M_1$.
The counts increase by $c_m$ and $c_M$, respectively.
Addition increases $Q$ by $n\[x\ne0\]$.
To compose these actions, we should distinguish the extreme classes by their input values.

Let a coefficient $k=(d,r)\in K=\mathbb{Z}\times\mathbb{N}_0$ mean:

\\[
(a,b)\longmapsto(a+d,b+r)
\\]

Coefficients compose by:

\\[
(d_2,r_2)\diamond(d_1,r_1)=(d_1+d_2,r_1+r_2),\qquad 0_K=(0,0)
\\]

A tag again records coefficients by input value.
We first define the common tag form used here and in BOJ 17475.
For integer sets, write:

\\[
J+d:=\Set{a+d\mid a\in J},\qquad
J<J^\prime\iff
\forall a\in J\ \forall b\in J^\prime,\ a<b
\\]

Let $\mathscr{I}$ be the family of integer intervals, including the empty set and unbounded intervals.
Let $\mathscr{P}$ be the family of sets containing at most one integer.
Explicitly:

\\[
\begin{align\*}
\mathscr{I}&=\\{\emptyset\\}\cup
\Set{[\ell:r]\cap\mathbb{Z}\mid
\ell,r\in\overline{\mathbb{Z}},\ \ell\le r}, \nl
\mathscr{P}&=\\{\emptyset\\}\cup\Set{\\{a\\}\mid a\in\mathbb{Z}}.
\end{align\*}
\\]

Thus $J\in\mathscr{I}$ means that every integer between two members of $J$ also belongs to $J$,
while $J\in\mathscr{P}\iff J\subseteq\mathbb{Z}\ \land\ \card{J}\le1$.
For example, $[2:5]\cap\mathbb{Z}$ and $\Set{a\in\mathbb{Z}\mid a\le3}$ belong to $\mathscr{I}$,
whereas $\emptyset$ and $\\{3\\}$ belong to both families.

Write $d((d,r))=d$ for the displacement coordinate.
Using the graph notation $(J,k)=J\times\\{k\\}$, define:

\\[
\mathcal{L}(K):=
\left\\{
\bigcup_{\alpha\in\\{-,0,+\\}}(J_\alpha,k_\alpha)
\;\middle|\;
\begin{array}{l}
J_0\in\mathscr{I},\quad J_-,J_+\in\mathscr{P},\quad k_\alpha\in K, \nl
J_\alpha<J_\beta,\quad
J_\alpha+d(k_\alpha)<J_\beta+d(k_\beta)
\quad(\alpha<\beta)
\end{array}
\right\\}
\\]

Here $-<0<+$.
Thus the central piece is an interval, and each outer piece is empty or a singleton.
The two order conditions make the current-value map $a\mapsto a+d(k_\alpha)$ strictly increasing across pieces.
In particular, distinct current-value classes remain distinct at an easy node.
For this problem, take:

\\[
\mathcal{L}=\mathcal{L}(K),\qquad
e_\mathcal{L}=(\mathbb{Z},0\_K),\qquad
0_\mathcal{L}=\emptyset
\\]

Composition records exactly the inputs admitted at both stages:

\\[
l_2\odot l_1
=\Set{(a,k_2\diamond k_1)\mid
(a,k_1)\in l_1,\ (a+d(k_1),k_2)\in l_2}
\\]

Equivalently, if $l_t=\bigcup_\alpha(J_{t,\alpha},k_{t,\alpha})$, then:

\\[
l_2\odot l_1
=\bigcup_{\alpha,\beta\in\\{-,0,+\\}}
\left(
J_{1,\alpha}\cap(J_{2,\beta}-d(k_{1,\alpha})),
k_{2,\beta}\diamond k_{1,\alpha}
\right)
\\]

For $k=(d,r)$, the output coefficient is $(d_1+d_2,r_1+r_2)$.
Only nine piece pairs are examined, and at most three pieces survive.

<details markdown="1"> <summary> Proof </summary>

Write $I_t=J_{t,0}$.
Inputs using both central pieces form the interval:

\\[
J=I_1\cap(I_2-d(k_{1,0}))
\\]

Every other nonempty intersection is a singleton, since the current-value map is injective.
If $J\ne\emptyset$, two possible inputs below $J$ are the first tag's lower point
and the preimage of the second tag's lower point in $I_1$.
They cannot both survive: when the latter exists, strict increase sends the former below the second tag's domain.
The upper side is symmetric.

If a central interval is empty, injectivity leaves at most two inputs.
Otherwise, $J=\emptyset$ means that the translated central intervals are disjoint.
At most one input from $I_1$ can then reach a second-tag isolated point.
If such an input exists, one first-tag outer point is rejected; otherwise, only the two first-tag outer points may survive.
Hence there are at most two isolated points when $J=\emptyset$.

The product preserves strict order, so it belongs to $\mathcal{L}(K)$.
Associativity follows from the graph formula and associativity of $\diamond$.

</details>

Now we should compute the action from the summary alone.
Choose a representation $l=\bigcup_{j\in\\{-,0,+\\}}(J_j,k_j)$ and put $I=J_0$, $P=J_-\cup J_+$.
Their counts are:

\\[
c(w)=
\begin{cases}
c_m &; w=m_1 \nl
c_M &; w=M_1,\ w\ne m_1 \nl
0 &; \text{otherwise}
\end{cases}
\qquad(w\in P)
\\]

The separate cases avoid counting a uniform node twice.
After removing the isolated groups, put:

\\[
n_I=n-\sum_{w\in P}c(w),\qquad
u_I=
\begin{cases}
m_2 &; m_1\in P \nl
m_1 &; m_1\notin P
\end{cases},
\qquad
v_I=
\begin{cases}
M_2 &; M_1\in P \nl
M_1 &; M_1\notin P.
\end{cases}
\\]

The tag is valid exactly when:

\\[
n_I=0
\quad\lor\quad
\left(I\ne\emptyset\ \land\ \inf I\le u_I\le v_I\le\sup I\right)
\\]

Indeed, a present lower isolated point must be the minimum, and a present upper isolated point must be the maximum.
Removing an extreme exposes its strict second extreme.
Thus the test checks that all remaining values lie in $I$.
Conversely, if an allowed isolated point lies strictly between the node's extrema,
one of those extrema is outside the whole allowed set, and the interval test fails.

If invalid, set $\lambda_l(E,Q)=\bot$.
Otherwise, the group data and current-value map are:

\\[
(n_j,u_j,v_j)=
\begin{cases}
(n_I,u_I,v_I) &; J_j=I \nl
(c(w),w,w) &; J_j=\\{w\\},\ w\in P
\end{cases}
\\]

\\[
g_l(t)=
\begin{cases}
t+d_j &; t\in J_j \nl
t &; t\in\\{-\infty,+\infty\\}
\end{cases}
\\]

\\[
E^\prime=\left(n,g_l(m_1),g_l(m_2),c_m,g_l(M_2),g_l(M_1),c_M\right)
\\]

Strict increase preserves the order of distinct values and their multiplicities.
Thus:

\\[
\lambda_l(E,Q)=\left(E^\prime,Q+\sum_{j:n_j>0}n_jr_j\right)
\\]

Every tag fixes $e_\mathcal{S}$ and $\bot$.
The validity test and the exact pointwise action give total endomorphisms by the absorbing-extension argument.
The result depends only on the coefficient graph.
After discarding empty pieces and merging adjacent equal-coefficient pieces, each tag uses $O(1)$ words.
Composition and application take $O(1)$ time.

Finally, addition converts to:

\\[
C(A_x,s)=(\mathbb{Z},(x,\[x\ne0\]))
\\]

For chmax and chmin:

\\[
C(L_y,s)=
\begin{cases}
e_\mathcal{L} &; y\le m_1 \nl
(\\{m_1\\},(y-m_1,1))\cup([m_2,+\infty)\cap\mathbb{Z},0_K)
&; m_1<y<m_2 \nl
\text{undefined} &; y\ge m_2,
\end{cases}
\\]

\\[
C(U_y,s)=
\begin{cases}
e_\mathcal{L} &; y\ge M_1 \nl
((-\infty,M_2]\cap\mathbb{Z},0_K)\cup(\\{M_1\\},(y-M_1,1))
&; M_2<y<M_1 \nl
\text{undefined} &; y\le M_2.
\end{cases}
\\]

At a uniform node, an effective clamp gives a singleton-domain tag.
The graph refers to actual input values, so the same tag can be pushed to either child.

The query reads $Q$ only on regular summaries.
Although $Q$ is additive there, it has no integer-valued additive extension to all of $\mathcal{S}$.
For example, a regular $s$ with $Q(s)=1$ would give:

\\[
\bot\oplus s=\bot
\quad\Longrightarrow\quad Q(\bot)+1=Q(\bot)
\\]

This is why allowing algebraic states outside $\Phi(X^\ast)$ matters for this construction.

### Complexity

The distinct-value potential used for BOJ 17474 is insufficient here:
a partial addition can create many distinct values at an ancestor.
Index the nodes as in the algorithm post, with root $1$.
Define:

\\[
p(v)=\left\lfloor\frac v2\right\rfloor\quad(v\ne1),\qquad
d(v)=\left\lfloor\log_2v\right\rfloor
\\]

\\[
\Psi=\sum_{v\ne1}d(v)
\left(\[M_1(v)<M_1(p(v))\]+\[m_1(v)>m_1(p(v))\]\right)
\\]

There are fewer than $2N$ edges, two indicators per edge, and each weight is at most $h$.
Thus $0\le\Psi_0<4Nh$.

Inside a fully updated subtree, addition preserves the indicators.
A monotone clamp cannot create one: equal parent and child extrema remain equal after applying the same clamp.
Only edges incident to partially covered nodes can gain potential.
There are at most $3P_t$ such edges, each gaining at most $2h$.

Now consider a hard full chmin node $v$.
Choose a leaf with value $M_2(v)$.
Along its path from $v$, take the edge whose parent still contains $M_1(v)$ but whose child does not.
Since no value lies strictly between $M_2(v)$ and $M_1(v)$, that child's maximum is $M_2(v)$.
After clamping at $y\le M_2(v)$, both extrema become $y$, so the maximum indicator disappears.
Hard chmax has the symmetric argument for the minimum indicator.

Several hard nodes may use the same disappearing indicator.
However, an edge at depth $d$ has at most $d$ possible hard ancestors, while deleting its indicator releases exactly $d$ potential units.
Therefore:

\\[
\Delta\Psi_t\le6hP_t-H_t,\qquad
\sum_tH_t\le\Psi_0+6h\sum_tP_t=O(Nh+Mh^2)
\\]

All tag and summary operations take constant time.
Thus the total time complexity is $O(Nh+Mh^2)$, with $O(h)$ time per query and $O(N)$ memory.

## [[BOJ 17475] 수열과 쿼리 27](https://www.acmicpc.net/problem/17475)

### Task

An integer array $A$ and two arrays $B,C$, initially $B_i=C_i=A_i$, are given.
Support range addition, chmax, and chmin on $A$.
After every operation:

\\[
B_i\gets\min(B_i,A_i),\qquad C_i\gets\max(C_i,A_i)
\\]

For a range $[l:r]$, answer:

\\[
\min_{l\le i\le r}A_i,\qquad
\min_{l\le i\le r}B_i,\qquad
\max_{l\le i\le r}C_i
\\]

Equivalently:

\\[
B_i^{(t)}=\min_{0\le u\le t}a_i^{(u)},\qquad
C_i^{(t)}=\max_{0\le u\le t}a_i^{(u)}
\\]

### Solution

We use the same extrema summary $E$ and the same strict-gap conversion tests as in BOJ 17477.
The additional information should retain historical extrema during delayed updates.
Take:

\\[
X=\Set{(a,b,c)\in\mathbb{Z}^3\mid b\le a\le c}
\\]

The point updates are:

\\[
\begin{align\*}
A_x(a,b,c)&=(a+x,\min(b,a+x),\max(c,a+x)), \nl
L_y(a,b,c)&=(\max(a,y),b,\max(c,y)), \nl
U_y(a,b,c)&=(\min(a,y),\min(b,y),c).
\end{align\*}
\\]

Thus:

\\[
\mathcal{T}=\Set{A_x\mid x\in\mathbb{Z}}
\cup\Set{L_y\mid y\in\mathbb{Z}}
\cup\Set{U_y\mid y\in\mathbb{Z}}
\\]

For example, chmax cannot lower the historical minimum, and chmin cannot raise the historical maximum.
Store:

\\[
\Phi((a_i,b_i,c_i)_i)=\left(E((a_i)_i),\beta,\gamma\right),\qquad
\beta=\min_i b_i,\qquad \gamma=\max_i c_i
\\]

Then:

\\[
\begin{align\*}
\mathcal{S}&=\Phi(X^\ast)\sqcup\\{\bot\\},\qquad
e_\mathcal{S}=(E_\varepsilon,+\infty,-\infty), \nl
(E,\beta,\gamma)\oplus(F,\beta^\prime,\gamma^\prime)
&=(E\boxplus F,\min(\beta,\beta^\prime),\max(\gamma,\gamma^\prime)).
\end{align\*}
\\]

As before, $\bot$ is absorbing.

For a group receiving displacements $(\Delta_1,\ldots,\Delta_k)$, put:

\\[
D_0=0,\qquad D_j=\sum_{t=1}^j\Delta_t,\qquad
d=D_k,\qquad p=\min_{0\le j\le k}D_j,\qquad q=\max_{0\le j\le k}D_j
\\]

The entire history acts as:

\\[
(a,b,c)\longmapsto
\left(a+d,\min(b,a+p),\max(c,a+q)\right)
\\]

Thus we use coefficients:

\\[
K=\Set{(d,p,q)\in\mathbb{Z}^3\mid p\le\min(0,d),\ q\ge\max(0,d)},
\qquad 0_K=(0,0,0)
\\]

Suppose $k_1=(d_1,p_1,q_1)$ is followed by $k_2=(d_2,p_2,q_2)$.
The second history starts from $a+d_1$, so its extreme displacements relative to $a$ are $d_1+p_2$ and $d_1+q_2$.
Therefore:

\\[
k_2\diamond k_1
=\left(d_1+d_2,\min(p_1,d_1+p_2),\max(q_1,d_1+q_2)\right)
\\]

The product preserves the defining inequalities of $K$, is associative, and has identity $0_K$.
Its displacement coordinate is $d((d,p,q))=d$.
For example, adding $5$ and then $-5$ gives $(d,p,q)=(0,0,5)$.
The final value is unchanged, but the intermediate maximum is retained.

Take the common coefficient-graph tag set:

\\[
\mathcal{L}=\mathcal{L}(K),\qquad
e_\mathcal{L}=(\mathbb{Z},(0,0,0)),\qquad
0_\mathcal{L}=\emptyset
\\]

With this history product $\diamond$, graph composition is:

\\[
l_2\odot l_1
=\Set{(a,k_2\diamond k_1)\mid
(a,k_1)\in l_1,\ (a+d(k_1),k_2)\in l_2}
\\]

The closure proof depends only on the current translations.
Hence the product still has at most three pieces, while its coefficients retain every intermediate historical extremum.

Use the validity test and the formulas for $n_j,u_j,v_j,g_l,E^\prime$ from BOJ 17477.
For invalid summaries, put $\lambda_l(s)=\bot$.
For valid nonempty summaries:

\\[
\lambda_l(E,\beta,\gamma)=
\left(
E^\prime,
\min\left(\beta,\min_{j:n_j>0}(u_j+p_j)\right),
\max\left(\gamma,\max_{j:n_j>0}(v_j+q_j)\right)
\right)
\\]

No correlation with old histories is needed, because:

\\[
\begin{align\*}
\min_i\min(b_i,a_i+p_{j(i)})
&=\min\left(\beta,\min_j\left(p_j+\min_{i:a_i\in J_j}a_i\right)\right), \nl
\max_i\max(c_i,a_i+q_{j(i)})
&=\max\left(\gamma,\max_j\left(q_j+\max_{i:a_i\in J_j}a_i\right)\right),
\end{align\*}
\\]

where the inner extrema are taken only over occupied pieces.
Every tag fixes the empty summary and $\bot$.
The exact action and the same validity test again give total endomorphisms.

For addition, put:

\\[
k_x=(x,\min(0,x),\max(0,x)),\qquad
C(A_x,s)=(\mathbb{Z},k_x)
\\]

For an effective easy chmax or chmin, the changed extreme class receives, respectively:

\\[
k^-=(y-m_1,0,y-m_1),\qquad k^+=(y-M_1,y-M_1,0)
\\]

Thus conversion is:

\\[
C(L_y,s)=
\begin{cases}
e_\mathcal{L} &; y\le m_1 \nl
(\\{m_1\\},k^-)\cup([m_2,+\infty)\cap\mathbb{Z},0_K)
&; m_1<y<m_2 \nl
\text{undefined} &; y\ge m_2,
\end{cases}
\\]

\\[
C(U_y,s)=
\begin{cases}
e_\mathcal{L} &; y\ge M_1 \nl
((-\infty,M_2]\cap\mathbb{Z},0_K)\cup(\\{M_1\\},k^+)
&; M_2<y<M_1 \nl
\text{undefined} &; y\le M_2.
\end{cases}
\\]

Every singleton is easy.
The three query answers are $m_1,\beta,\gamma$.

### Complexity

The current-value updates and hard-node tests are exactly those of BOJ 17477.
Historical fields do not affect which nodes are visited.
Thus we use the same weighted edge potential:

\\[
\Psi=\sum_{v\ne1}d(v)
\left(\[M_1(v)<M_1(p(v))\]+\[m_1(v)>m_1(p(v))\]\right)
\\]

The same argument gives $\Psi_0=O(Nh)$ and $\Delta\Psi_t\le6hP_t-H_t$.
Updating historical fields and composing history coefficients require only constant work per visit.
Therefore, the total time complexity is $O(Nh+Mh^2)$,
with $O(h)$ time per query and $O(N)$ memory.

