---
layout: post
title: "Segment Tree Beats"
subtitle: "segment-tree-beats"
categories: computer-science
tags: algorithms
---

* this unordered seed list will be replaced by the toc
{:toc}

## Introduction

**Segment Tree Beats** is a technique used to solve problems that involve range queries and updates on arrays,
particularly when the operations are more complex than simple sum or minimum/maximum queries.
It is an extension of the segment tree with lazy propagation, designed to handle more advanced operations efficiently.
Read posts on [segment tree](/computer-science/segment-tree.html) and [lazy propagation](/computer-science/lazy-propagation.html)
for a prerequisite understanding of the concepts.

<!--more-->

## Explanation

### Summaries and Lazy Tags

Suppose that $X$, a space of elements of a certain type, is given.
Then $(X^\ast, \Vert, \varepsilon)$ is a monoid, where $X^\ast$ is the set of
all finite sequences of elements of $X$, $\Vert$ is the concatenation operation,
and $\varepsilon$ is the empty sequence.
Also, $\mathcal{T}$ is a set of all given updates on $X$:
for $T \in \mathcal{T}$, $T: X \to X$ is a function that updates an element of $X$ into another element of $X$.
Then naturally $T^\ast: X^\ast \to X^\ast$ is defined as:

\\[
\[T^\ast A \]_i = T(A_i) \qquad (A \in X^\ast, 1 \le i \le \abs{A})
\\]

To handle these updates efficiently, we should define a monoid $(\mathcal{S}, \oplus, e_\mathcal{S})$,
where $\mathcal{S}$ is a space of summaries of $X^\ast$ which will be stored in the segment tree nodes,
$\oplus$ is a binary operation that combines two summaries, and $e_\mathcal{S}$ is the identity element of the operation $\oplus$.
We only require $\Phi(X^\ast)\subseteq\mathcal{S}$; some algebraic states of $\mathcal{S}$ may not represent an actual sequence.
Thus, we need to define a monoid homomorphism $\Phi: (X^\ast, \Vert, \varepsilon) \to (\mathcal{S}, \oplus, e_\mathcal{S})$ that satisfies the following properties:
- $\Phi(\varepsilon) = e_\mathcal{S}$
- $\Phi(A \Vert B) = \Phi(A) \oplus \Phi(B)$

In other words, $\Phi$ is a sequence summarizing function.
Now, we should transform the update functions $T \in \mathcal{T}$ into a lazy tag to use the lazy propagation technique.
We then again need to define a monoid $(\mathcal{L}, \odot, e_\mathcal{L})$, where $\mathcal{L}$ is a space of lazy tags,
$\odot$ is a binary operation that combines two lazy tags, and $e_\mathcal{L}$ is the identity element of the operation $\odot$.
Each lazy tag $l \in \mathcal{L}$ acts on a summary $s \in \mathcal{S}$ to produce another summary,
so it can be mapped to a function $\lambda_l: \mathcal{S} \to \mathcal{S}$, which is an endomorphism of the monoid $(\mathcal{S}, \oplus, e_\mathcal{S})$.
- $\lambda_{e_\mathcal{L}} = \text{id}_{\mathcal{S}}$
- $\lambda_{l_2 \odot l_1} = \lambda_{l_2} \circ \lambda_{l_1}$
- $\lambda_l(e_\mathcal{S}) = e_\mathcal{S}$
- $\lambda_l(s_1 \oplus s_2) = \lambda_l(s_1) \oplus \lambda_l(s_2)$

Here $l_2\odot l_1$ means that $l_1$ is applied first, and $l_2$ afterward.
Thus the action is specified by a monoid homomorphism:

\\[
\rho:\mathcal{L}\to\operatorname{End}(\mathcal{S}),\qquad
\rho(l)=\lambda_l
\\]

The two homomorphisms are:

\\[
(X^\ast, \Vert, \varepsilon) \xrightarrow{\Phi} (\mathcal{S}, \oplus, e_\mathcal{S}), \qquad
(\mathcal{L}, \odot, e_\mathcal{L}) \xrightarrow{\rho}
(\operatorname{End}(\mathcal{S}), \circ, \operatorname{id}_{\mathcal{S}})
\\]

Now we should map the update functions $T \in \mathcal{T}$ to lazy tags $l \in \mathcal{L}$.
However, here we face a major problem: unlike the case of simple updates, the update functions $T$ may not be converted to lazy tags $l$ in a straightforward manner.
More specifically, those conversions may exist mathematically, but could be very inefficient to compute in practice:
some update functions $T$ may require a lot of information about the elements of $X$ to compute the corresponding lazy tag $l$,
so the size of the summary space, lazy tag space, and the time complexity of the operations may become too large to handle.
To overcome this problem, we use a technique called **segment tree beats**.

### Partial Conversion

First, we define:

\\[
X_s \coloneqq \Set{x \in X \| \exists A \in \Phi^{-1}(s), x \in A} \qquad (s \in \mathcal{S})
\\]

Then we define a lazy tag conversion function $C: \mathcal{T} \times \mathcal{S} \rightharpoonup \mathcal{L}$, which is a partial function.
Let's denote the domain of $C$ by $D \coloneqq \text{dom}(C) \subseteq \mathcal{T} \times \mathcal{S}$.
Then we require that for any $(T, s) \in D$, for all $x\in X_s$:

\\[
\lambda_{C(T, s)}(\Phi(\[x\])) = \Phi(\[T(x)\])
\\]

In other words, the converted lazy tag $C(T, s)$ should act on every possible element $x$ in the summary $s$ in the same way as the original update function $T$.
Then we can define a following new update function:

\\[
\widehat{\mathcal{T}}: D \to \mathcal{S}: (T, s) \mapsto \lambda_{C(T, s)}(s)
\\]

We require conversion to succeed on every singleton summary $\Phi(\[x\])$.
At a fully covered node with summary $s$, there are two cases:

1. $(T,s)\in D$: apply the lazy tag $C(T,s)$ and stop.
2. $(T,s)\notin D$: push the pending tag, recursively update both children, and merge their summaries.

We call these nodes **easy** and **hard**, respectively.
At a partially covered node, we push and recurse as in ordinary lazy propagation.
At a disjoint node, we return immediately.
Since every leaf is easy, the recursion always terminates.

Finally, we should find a potential function $\Psi: \text{Tree} \to \mathbb{R}_{\ge 0}$
which pays for the extra recursion at hard nodes.
The potential is problem-specific; it may depend on a node's distinct values, numerical width, or its relation to its parent.
It is used only for the complexity proof and need not be stored in the tree.
Summarizing the above discussion, the data structure is expressed as follows:

\\[
\operatorname{Beats}=
\Big( X, (\mathcal{S}, \oplus, e_\mathcal{S}), \Phi, \mathcal{T},
(\mathcal{L}, \odot, e_\mathcal{L}), \rho, C, \Psi \Big)
\\]

The remaining notation is derived:

\\[
\lambda_l=\rho(l),\qquad D=\operatorname{dom}C,\qquad
\widehat{\mathcal{T}}(T,s)=\lambda_{C(T,s)}(s)
\\]

Thus the tuple retains the point space, the two monoids, the summary map, the update family,
the lazy action, the conversion map, and the potential.

### Lazy Propagation

Let $s_v$ be the stored summary and $p_v$ the pending lazy tag of a node $v$.
The tag $p_v$ has already been applied to $s_v$, but has not been propagated to its children.
For every internal node, we maintain:

\\[
s_v=\lambda_{p_v}(s_{2v}\oplus s_{2v+1})
\\]

Applying a converted tag $l$ to the whole node gives:

\\[
s_v\gets\lambda_l(s_v),\qquad p_v\gets l\odot p_v
\\]

Before accessing the children, we push:

\\[
\begin{align\*}
s_{2v}&\gets\lambda_{p_v}(s_{2v}), & p_{2v}&\gets p_v\odot p_{2v}, \nl
s_{2v+1}&\gets\lambda_{p_v}(s_{2v+1}), & p_{2v+1}&\gets p_v\odot p_{2v+1}, \nl
&&p_v&\gets e_\mathcal{L}
\end{align\*}
\\]

The same tag is sent to both children. We do not run $C$ again while pushing:
conversion concerns a new update $T$, whereas a pending tag already has an exact summary action.
After recursively updating the children, we set $s_v=s_{2v}\oplus s_{2v+1}$.

### An Absorbing Extension

The condition $\lambda_l\in\operatorname{End}(\mathcal{S})$ is a global condition.
A formula which is correct only when the node passes an easy-case test does not by itself define an endomorphism.
For example, changing only the maximum class requires information about which input values the tag is allowed to act on.

Suppose that $\mathcal{S}_0=\Phi(X^\ast)$ is the ordinary summary monoid.
We can extend it by an absorbing element $\bot$:

\\[
\mathcal{S}=\mathcal{S}_0\sqcup\\{\bot\\},\qquad
\bot\oplus s=s\oplus\bot=\bot
\\]

Let a tag $l$ describe a point transformation $f_l:Y_l\to X$ on an allowed set $Y_l\subseteq X$.
Assume that the summary determines whether every point is in $Y_l$, and determines the exact transformed summary when this is true.
Define:

\\[
\lambda_l(s)=
\begin{cases}
e_\mathcal{S} &; s=e_\mathcal{S} \nl
\Phi(f_l^\ast A) &; s=\Phi(A),\ A\in Y_l^\ast \nl
\bot &; \text{otherwise}
\end{cases}
\\]

In particular, $\lambda_l(\bot)=\bot$.
The middle expression must be independent of the choice of $A$ representing $s$.
Then $\lambda_l$ is a total endomorphism of $\mathcal{S}$.

_Proof._
If either input summary is rejected, their concatenation contains a disallowed point and is also rejected.
Both sides of the endomorphism law are $\bot$.
Otherwise, pointwise transformation commutes with concatenation:

\\[
\begin{align\*}
\lambda_l(\Phi(A)\oplus\Phi(B))
&=\Phi(f_l^\ast(A\Vert B)) \nl
&=\Phi(f_l^\ast A\Vert f_l^\ast B) \nl
&=\lambda_l(\Phi(A))\oplus\lambda_l(\Phi(B)).
\end{align\*}
\\]

The empty summary and $\bot$ satisfy the same law by definition.

---

Tag composition must retain the allowed inputs as well as their outputs:

\\[
Y_{l_2\odot l_1}
=\Set{x\in Y_{l_1}\mid f_{l_1}(x)\in Y_{l_2}},\qquad
f_{l_2\odot l_1}=f_{l_2}\circ f_{l_1}
\\]

If these partial transformations have constant-size records closed under composition,
we obtain a lazy tag monoid satisfying the required action law.
Converted tags are valid on every point of the actual node, and therefore on every point of either child.
Thus $\bot$ is never stored during execution.

### Algebraic Representation and Efficiency

The algebraic conditions alone do not imply an efficient algorithm.
For arbitrary pointwise updates, we could choose $\mathcal{S}=X^\ast$, $\Phi=\operatorname{id}$,
and let a lazy tag be the entire chronological list of updates.
Every pointwise update preserves concatenation, so this is an endomorphic representation.
However, summaries and tags may grow arbitrarily large.

Conversely, some queries cannot be recovered from constant-size mergeable summaries.
Consider exact distinct-count queries over values in $[1:2n]$.
For every $n$-element subset $U$, let $A_U$ list its elements.
If $U\neq V$ and $\Phi(A_U)=\Phi(A_V)$, choose $z\in U\setminus V$.
Then:

\\[
\Phi(A_U\Vert\[z\])=\Phi(A_U)\oplus\Phi(\[z\])
=\Phi(A_V)\oplus\Phi(\[z\])=\Phi(A_V\Vert\[z\])
\\]

But the two sequences have $n$ and $n+1$ distinct values.
Thus at least $\binom{2n}{n}$ summaries are necessary, requiring:

\\[
\log_2\binom{2n}{n}\ge n
\\]

bits in the worst case. In particular, $O(1)$ words of $O(\log n)$ bits do not suffice.
This concerns queries answered from the summary alone; it does not exclude queries which inspect descendants.

## Proof of Correctness

First, we show that the singleton conversion condition gives the correct update on an entire easy node.

_Proof._
Let $A=\[a_1,\ldots,a_k\]$ and suppose that $(T,\Phi(A))\in D$.
Write $l=C(T,\Phi(A))$.
Since every $a_i\in X_{\Phi(A)}$, we have:

\\[
\begin{align\*}
\widehat{\mathcal{T}}(T,\Phi(A))
&=\lambda_l\left(\bigoplus_{i=1}^k\Phi(\[a_i\])\right) \nl
&=\bigoplus_{i=1}^k\lambda_l(\Phi(\[a_i\])) \nl
&=\bigoplus_{i=1}^k\Phi(\[T(a_i)\]) \nl
&=\Phi(T^\ast A).
\end{align\*}
\\]

For $A=\varepsilon$, the result follows from $\lambda_l(e_\mathcal{S})=e_\mathcal{S}$.

---

Applying a tag preserves the lazy invariant because:

\\[
\lambda_l(s_v)
=\lambda_l\bigl(\lambda_{p_v}(s_{2v}\oplus s_{2v+1})\bigr)
=\lambda_{l\odot p_v}(s_{2v}\oplus s_{2v+1})
\\]

Pushing also preserves it, since:

\\[
\lambda_{p_v}(s_{2v}\oplus s_{2v+1})
=\lambda_{p_v}(s_{2v})\oplus\lambda_{p_v}(s_{2v+1})
\\]

Thus an easy node is updated exactly.
At a hard or partially covered node, pushing makes the children available with the correct summaries.
Inductively, their recursive updates are correct, and merging them gives the correct parent summary.
Every leaf is easy, so this proves correctness of the range update.

A range query returns the stored summary at fully covered nodes and merges a disjoint ordered cover of the query interval.
By the homomorphism property of $\Phi$, this is the correct summary of the queried sequence.

## Complexity

Let $N$ be the array size and $M$ the total number of operations. Define:

\\[
h=\max(1,\lceil\log_2N\rceil)
\\]

Assume that summaries and lazy tags use $O(1)$ words, and that merge, conversion, tag composition,
and tag application each take $O(1)$ time.
All arithmetic is assumed to fit the word model.
Building the tree takes $O(N)$ time and $O(N)$ memory.
A range query takes $O(h)$ time, as in ordinary lazy propagation.

For the $t$-th update, let $P_t$ be the number of partially covered nodes and $H_t$ the number of fully covered hard nodes.
Only these nodes recurse into their children, so the work is:

\\[
O(P_t+H_t+1)
\\]

There are at most two partially covered nodes at each depth. Thus $P_t=O(h)$.
The extra term $H_t$ can be large for one update, so we need an amortized analysis.
Suppose that a nonnegative potential satisfies:

\\[
\Psi_t-\Psi_{t-1}\le b_t-H_t
\\]

where $b_t$ bounds the potential increase caused by the update.
Summing over all updates gives:

\\[
\sum_t H_t
\le\Psi_0-\Psi_{\mathrm{final}}+\sum_t b_t
\le\Psi_0+\sum_t b_t
\\]

Therefore, including construction and queries, the total time is:

\\[
O\left(N+Mh+\Psi_0+\sum_t b_t\right)
\\]

For example, $\Psi_0=O(Nh)$ and $b_t=O(h)$ give $O((N+M)h)$ total time.
If $b_t=O(h^2)$ instead, the bound becomes $O(Nh+Mh^2)$.
Other problems have an additional factor depending on the numerical range or the word size.
There is no single amortized bound for every segment tree beats problem.

The potential is evaluated on the logical array after all pending updates, including those not yet pushed to descendants.
Queries and pushes change only the representation of this array, so they do not change the potential.

## Code

Let's see the sample code in the same `Node` style as the ordinary segment tree.
`Update::convert` returns `optional<Lazy>`: a tag for an easy node, and `nullopt` for a hard node.
An update which changes nothing should return the identity tag.

```cpp
struct Lazy {
    ...
    static Lazy identity();
    static Lazy compose(const Lazy& newer, const Lazy& older);
    bool is_identity() const;
};

struct Node {
    ...
    static Node identity();
    static Node merge(const Node& a, const Node& b);
    void apply_lazy(const Lazy& lz);
};

struct Update {
    ...
    optional<Lazy> convert(const Node& s) const;
};

template <class Node, class Lazy, class Update>
struct SegTreeBeats {
    int n;
    vector<Node> tree;
    vector<Lazy> lazy;

    SegTreeBeats(const vector<Node>& a) {
        n = (int)a.size() - 1; // 1-indexed, n >= 1
        tree.assign(4 * n + 5, Node::identity());
        lazy.assign(4 * n + 5, Lazy::identity());
        build(1, 1, n, a);
    }

    void pull(int nd) {
        tree[nd] = Node::merge(tree[nd << 1], tree[nd << 1 | 1]);
    }

    void build(int nd, int l, int r, const vector<Node>& a) {
        if(l == r) {
            tree[nd] = a[l];
            return;
        }
        int m = (l + r) >> 1;
        build(nd << 1, l, m, a);
        build(nd << 1 | 1, m + 1, r, a);
        pull(nd);
    }

    void apply(int nd, const Lazy& lz) {
        tree[nd].apply_lazy(lz);
        lazy[nd] = Lazy::compose(lz, lazy[nd]);
    }

    void push(int nd) {
        if(lazy[nd].is_identity()) return;
        apply(nd << 1, lazy[nd]);
        apply(nd << 1 | 1, lazy[nd]);
        lazy[nd] = Lazy::identity();
    }

    void update(int nd, int l, int r, int ql, int qr, const Update& op) {
        if(qr < l || r < ql) return;
        if(ql <= l && r <= qr) {
            auto tag = op.convert(tree[nd]);
            if(tag) {
                apply(nd, *tag);
                return;
            }
        }
        assert(l != r); // conversion must succeed at a leaf
        push(nd);
        int m = (l + r) >> 1;
        update(nd << 1, l, m, ql, qr, op);
        update(nd << 1 | 1, m + 1, r, ql, qr, op);
        pull(nd);
    }

    Node query(int nd, int l, int r, int ql, int qr) {
        if(qr < l || r < ql) return Node::identity();
        if(ql <= l && r <= qr) return tree[nd];
        push(nd);
        int m = (l + r) >> 1;
        return Node::merge(
            query(nd << 1, l, m, ql, qr),
            query(nd << 1 | 1, m + 1, r, ql, qr)
        );
    }

    void update(int l, int r, const Update& op) {
        update(1, 1, n, l, r, op);
    }

    Node query(int l, int r) {
        return query(1, 1, n, l, r);
    }
};
```

The template only handles traversal and propagation.
The summary, tag representation, conversion test, and potential must be constructed for the particular problem.

## Applications

* Range chmin with maximum and sum queries
* Range addition and floor division
* Range bitwise AND/OR with maximum queries
* Range addition and integer square root
* Range clamps with change counts or historical extrema

We discuss these constructions in [**PS: Segment Tree Beats**](/computer-science/PS-segbeats.html).
