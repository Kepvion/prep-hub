const STORAGE_KEY = "priyanka_prep_hub_v1";

const DSA_PHASES = [
  {
    id: "dsa-p0",
    title: "Phase 0: Core C++ STL & Foundations",
    badge: "Do First",
    prereq: "Prerequisite: None — unlocks every playlist below.",
    conceptHtml: `
      <p><b>Why first?</b> Problem playlists assume you already know C++ STL containers and complexity limits.</p>
      <ul>
        <li><b>10^8 ops/sec rule:</b> N &le; 10<sup>5</sup> needs O(N log N) or O(N); N &le; 20 means recursion/bitmask.</li>
        <li><b>STL:</b> <code>vector</code>, <code>unordered_map</code>, <code>map</code>, <code>set</code>, <code>stack</code>, <code>queue</code>, <code>deque</code>, <code>priority_queue</code>.</li>
      </ul>`,
    items: [
      {
        id: "p0-1",
        title: "Time & Space Complexity + Constraints Rule",
        note: "Understand O(1), O(log N), O(N), O(N log N) vs N limits",
        learnHtml: `<p><b>Hinglish:</b> C++ 1 second mein ~10<sup>8</sup> operations karta hai. Question ke constraint <code>N</code> ko dekh ke pehle hi pata chal jaata hai kaunsa algorithm lagega:</p>
        <ul>
          <li><code>N &le; 20</code> &rarr; Recursion / Backtracking / Bitmask (<code>2^N</code>)</li>
          <li><code>N &le; 1000</code> &rarr; <code>O(N^2)</code> nested loops / 2D DP</li>
          <li><code>N &le; 10^5</code> &rarr; <code>O(N log N)</code> (Sorting, Binary Search, Heap, Tree/Graph) ya <code>O(N)</code></li>
          <li><code>N &le; 10^9</code> &rarr; <code>O(log N)</code> ya <code>O(1)</code> Math</li>
        </ul>`
      },
      {
        id: "p0-2",
        title: "C++ STL: vector, sort, lower_bound, upper_bound, pair",
        note: "Dynamic arrays, custom sorting & binary search helpers",
        learnHtml: `<p><b>Kya seekhna hai:</b> Dynamic array (<code>vector</code>), ascending/descending sort, aur sorted array mein binary search bina loop likhe.</p>
        <pre>vector&lt;int&gt; a = {5, 1, 4, 4, 9};
sort(a.begin(), a.end()); // {1, 4, 4, 5, 9}
int idx1 = lower_bound(a.begin(), a.end(), 4) - a.begin(); // first &gt;= 4 (idx 1)
int idx2 = upper_bound(a.begin(), a.end(), 4) - a.begin(); // first &gt; 4  (idx 3)
pair&lt;int, int&gt; p = {10, 20};
auto [x, y] = p; // structured binding</pre>`
      },
      {
        id: "p0-3",
        title: "C++ STL: unordered_map vs map, unordered_set vs set",
        note: "O(1) avg frequency map vs O(log N) sorted keys",
        learnHtml: `<p><b>Hinglish:</b> Frequency count ya Two Sum ke liye <code>unordered_map</code> (fast O(1)). Jab keys sorted chahiye ya <code>lower_bound</code> lagana ho toh <code>map</code>/<code>set</code> (O(log N)).</p>
        <pre>unordered_map&lt;int, int&gt; freq;
for (int x : nums) freq[x]++;
if (freq.count(target)) { /* key exists */ }

set&lt;int&gt; s = {10, 20, 30};
auto it = s.lower_bound(15); // points to 20</pre>`
      },
      {
        id: "p0-4",
        title: "C++ STL: stack, queue, deque, priority_queue (min & max heap)",
        note: "LIFO, FIFO, both-ends deque, and heaps for Dijkstra/Top-K",
        learnHtml: `<p><b>Hinglish:</b> <code>priority_queue</code> default mein <b>Max-Heap</b> hota hai (sabse bada top pe). Dijkstra aur Kth-Largest ke liye <b>Min-Heap</b> chahiye hota hai.</p>
        <pre>priority_queue&lt;int&gt; maxH; // largest on top
priority_queue&lt;int, vector&lt;int&gt;, greater&lt;int&gt;&gt; minH; // smallest on top
deque&lt;int&gt; dq; // push_front, push_back, pop_front, pop_back (Sliding Window Max &amp; 0-1 BFS)</pre>`
      },
      {
        id: "p0-5",
        title: "Prefix Sum & Hashing Pattern",
        note: "Subarray Sum = K using prefix map (O(N))",
        learnHtml: `<p><b>Hinglish:</b> Range <code>[l..r]</code> ka sum O(1) mein nikalne ke liye <code>pref[r] - pref[l-1]</code>. Agar negative numbers bhi hain toh Sliding Window fail hota hai — tab <b>Prefix Sum + Map</b> chalta hai!</p>
        <pre>unordered_map&lt;int, int&gt; mp;
mp[0] = 1; // empty prefix
int sum = 0, ans = 0;
for (int x : nums) {
  sum += x;
  if (mp.count(sum - k)) ans += mp[sum - k];
  mp[sum]++;
}</pre>`
      },
      {
        id: "p0-6",
        title: "Recursion & Backtracking Pattern",
        note: "Base case + pick/not-pick + undo choice (pop_back)",
        learnHtml: `<p><b>Hinglish:</b> Har element ke paas 2 choice: <b>lo (pick)</b> ya <b>mat lo (skip)</b>. Call ke baad state wapas purani jaisi karna (<code>pop_back()</code>) hi Backtracking hai. DP se pehle yeh aana zaroori hai!</p>
        <pre>void subsets(int i, vector&lt;int&gt;&amp; a, vector&lt;int&gt;&amp; cur) {
  if (i == a.size()) { /* save cur */ return; }
  cur.push_back(a[i]);      // pick
  subsets(i + 1, a, cur);
  cur.pop_back();           // undo (backtrack)
  subsets(i + 1, a, cur);   // skip
}</pre>`
      },
      {
        id: "p0-7",
        title: "Linked List, Stack & Queue Basics",
        note: "Slow/fast pointer, reverse LL, Next Greater Element (Monotonic Stack)",
        learnHtml: `<p><b>3 Must-Know Patterns:</b> (1) Slow/Fast pointer for middle &amp; cycle detection, (2) 3-pointer Linked List reverse (<code>prev, curr, nxt</code>), (3) Monotonic Stack for Next Greater Element.</p>
        <pre>// Next Greater Element to Right (O(N))
stack&lt;int&gt; st;
vector&lt;int&gt; nge(n, -1);
for (int i = n - 1; i &gt;= 0; i--) {
  while (!st.empty() &amp;&amp; st.top() &lt;= a[i]) st.pop();
  if (!st.empty()) nge[i] = st.top();
  st.push(a[i]);
}</pre>`
      },
      {
        id: "p0-8",
        title: "Bit Manipulation & Math (for Codeforces)",
        note: "XOR (^), bit shifts, gcd, & Sieve of Eratosthenes",
        learnHtml: `<p><b>Hinglish:</b> <code>a ^ a = 0</code> aur <code>a ^ 0 = a</code> (duplicate hatane ka best trick). Bit check: <code>(x &gt;&gt; i) &amp; 1</code>. Fast prime table: Sieve <code>O(N log log N)</code>.</p>
        <pre>int g = std::gcd(a, b);
long long l = 1LL * a / g * b; // LCM without overflow
// Check ith bit set: if ((n &gt;&gt; i) &amp; 1)</pre>`
      }
    ]
  },
  {
    id: "dsa-p1",
    title: "Phase 1: Sliding Window (codestorywithMIK)",
    badge: "13 Core Lectures",
    prereq: "Requires: Phase 0 (unordered_map, deque)",
    playlistUrl: "https://www.youtube.com/playlist?list=PLpIkg8OmuX-J2Ivo9YdY7bRDstPPTVGvN",
    playlistLabel: "Open MIK Sliding Window Playlist (53 videos)",
    conceptHtml: `
      <p><b>Hinglish:</b> Do pointers <code>i</code> (left) aur <code>j</code> (right). Fixed window mein <code>j - i + 1 == k</code> hote hi answer nikalo aur <code>i++</code>. Variable window mein jab tak condition toote, <code>i++</code> shrink karo.</p>`,
    items: [
      { id: "sw-1", title: "Lec 1: Count Occurrences of Anagrams", note: "Fixed window + frequency map" },
      { id: "sw-2", title: "Lec 2: Find All Anagrams in a String (LC 438)", note: "Fixed window drill" },
      { id: "sw-3", title: "Lec 3: Minimum Size Subarray Sum (LC 209)", note: "Variable window i, j" },
      { id: "sw-4", title: "Lec 4: First negative integer in every window of size k", note: "Queue in fixed window" },
      { id: "sw-5", title: "Lec 5: Minimum Window Substring (LC 76)", note: "Google classic hard variable window" },
      { id: "sw-8", title: "Lec 8: Max Vowels in Substring of Given Length (LC 1456)", note: "Speed drill" },
      { id: "sw-10", title: "Lec 10: Longest Subarray of 1's After Deleting 1 Element (LC 1493)", note: "At-most-1-zero window" },
      { id: "sw-12", title: "Lec 12: Sliding Window Maximum (LC 239)", note: "Monotonic Deque (Google classic)" },
      { id: "sw-15", title: "Lec 15: Binary Subarrays With Sum (LC 930)", note: "atMost(k) - atMost(k-1) trick" },
      { id: "sw-16", title: "Lec 16: Subarray Product Less Than K (LC 713)", note: "MIK Khandani sliding window template" },
      { id: "sw-19", title: "Lec 19–20: Subarrays with K Different Integers (LC 992)", note: "Master atMost(K) - atMost(K-1)" },
      { id: "sw-27", title: "Lec 27: Permutation in String (LC 567)", note: "OA classic" },
      { id: "sw-36", title: "Lec 36 & 44: Substrings Containing abc (LC 1358) & Fruit Into Baskets (LC 904)", note: "Final drill" }
    ]
  },
  {
    id: "dsa-p2",
    title: "Phase 2: Binary Search & BS on Answer (codestorywithMIK)",
    badge: "14 Core Lectures",
    prereq: "Requires: Phase 0 (arrays, sorting)",
    playlistUrl: "https://www.youtube.com/playlist?list=PLpIkg8OmuX-LkgtrEF7eyyYWJM3m5tVQY",
    playlistLabel: "Open MIK Binary Search Playlist (51 videos)",
    conceptHtml: `
      <p><b>Hinglish:</b> Agar answer ek sorted range mein hai (e.g. speed 1 se maxPile), toh seedha <code>mid</code> speed maan ke check karo <code>canDo(mid)</code>. Agar true hai toh aur chhota try karo!</p>`,
    items: [
      { id: "bs-12", title: "Lec 12: Binary Search Recursive + Iterative (LC 704)", note: "Clean template" },
      { id: "bs-1", title: "Lec 1: First & Last Position in Sorted Array (LC 34)", note: "Lower/Upper bound (Amazon)" },
      { id: "bs-2", title: "Lec 2: Find Minimum in Rotated Sorted Array (LC 153)", note: "Sorted half elimination" },
      { id: "bs-6", title: "Lec 6: Search in Rotated Sorted Array (LC 33)", note: "Top interview Q" },
      { id: "bs-7", title: "Lec 7: Search in Rotated Sorted Array II (LC 81)", note: "With duplicates" },
      { id: "bs-3", title: "Lec 3: Search a 2D Matrix (LC 74)", note: "2D to 1D mapping" },
      { id: "bs-4", title: "Lec 4: Single Element in a Sorted Array (LC 540)", note: "Index parity trick" },
      { id: "bs-18", title: "Lec 18: Peak Index in a Mountain Array (LC 852)", note: "Mountain BS" },
      { id: "bs-11", title: "Lec 11: Koko Eating Bananas (LC 875)", note: "Must-know: BS on Answer!" },
      { id: "bs-10", title: "Lec 10: Minimum Time to Complete Trips (LC 2187)", note: "BS on Answer" },
      { id: "bs-19", title: "Lec 19: Minimum Speed to Arrive on Time (LC 1870)", note: "OA classic" },
      { id: "bs-29", title: "Lec 29: Minimum Days to Make m Bouquets (LC 1482)", note: "BS on Answer" },
      { id: "bs-30", title: "Lec 30: Magnetic Force Between Two Balls (LC 1552)", note: "Same as Aggressive Cows" },
      { id: "bs-22", title: "Lec 22: Median of Two Sorted Arrays (LC 4)", note: "Hard classic" }
    ]
  },
  {
    id: "dsa-p3",
    title: "Phase 3: Binary Trees & BST (codestorywithMIK)",
    badge: "15 Core + BST",
    prereq: "Requires: Phase 0 (Recursion, queue)",
    playlistUrl: "https://www.youtube.com/playlist?list=PLpIkg8OmuX-K23LhcamOcDlTBisiNJy5E",
    playlistLabel: "Open MIK Binary Tree Playlist (58 videos)",
    conceptHtml: `
      <p><b>Concept First:</b> DFS (Preorder Root-L-R, Inorder L-Root-R sorted in BST, Postorder L-R-Root) vs BFS Level-Order using <code>queue&lt;TreeNode*&gt;</code>.</p>`,
    items: [
      { id: "tr-19", title: "Lec 19 & 33: Preorder & Morris Inorder Traversal (LC 94)", note: "O(1) space traversal" },
      { id: "tr-1", title: "Lec 1–2: Binary Tree Right Side View (BFS + DFS, LC 199)", note: "Amazon classic" },
      { id: "tr-20", title: "Lec 20 & 22: Same Tree (LC 100) & Symmetric Tree (LC 101)", note: "Recursion warmup" },
      { id: "tr-40", title: "Lec 40: Diameter of Binary Tree (LC 543)", note: "Height + global max" },
      { id: "tr-18", title: "Lec 18: Binary Tree Maximum Path Sum (LC 124)", note: "Google/Amazon Hard" },
      { id: "tr-4", title: "Lec 4: Lowest Common Ancestor (LC 236)", note: "Top 5 Tree question" },
      { id: "tr-11", title: "Lec 11–12: Path Sum I & II (LC 112, 113)", note: "Backtracking on trees" },
      { id: "tr-3", title: "Lec 3 & 24: Construct Tree from Pre+In (LC 105) & In+Post (LC 106)", note: "Index splitting" },
      { id: "tr-5", title: "Lec 5: Check Completeness of Binary Tree (LC 958)", note: "BFS null check" },
      { id: "tr-26", title: "Lec 26: Maximum Width of Binary Tree (LC 662)", note: "Index normalization trick" },
      { id: "tr-29", title: "Lec 29: All Nodes Distance K in Binary Tree (LC 863)", note: "Parent map + BFS (leads into Graphs!)" },
      { id: "tr-34", title: "Lec 34–35: Time for Binary Tree to Be Infected (LC 2385)", note: "BFS & 1-pass DFS" },
      { id: "tr-46", title: "Lec 46: Step-By-Step Directions Node to Node (LC 2096)", note: "LCA + path" },
      { id: "tr-bst", title: "Bonus: BST Playlist (5 videos)", note: "Validate BST, Kth smallest, LCA in BST", url: "https://www.youtube.com/playlist?list=PLpIkg8OmuX-JpV83mP-tNpMz3xsDiE-u1" }
    ]
  },
  {
    id: "dsa-p4",
    title: "Phase 4: Graphs — Concepts & Qns (codestorywithMIK)",
    badge: "28 Core Lectures",
    prereq: "Requires: Phase 3 (BFS/DFS intuition) + Phase 0 (queue, priority_queue)",
    playlistUrl: "https://www.youtube.com/playlist?list=PLpIkg8OmuX-LZB9jYzbbZchk277H5CbdY",
    playlistLabel: "Open MIK Graph Concepts Playlist (50 videos)",
    conceptHtml: `
      <p><b>Why MIK's Graph playlist?</b> Starts from Lec 1 ("Graph will no more be a Nightmare") and builds step-by-step: DFS/BFS -> Cycles -> Topo Sort -> DSU -> Dijkstra -> Bellman/Floyd -> MST -> Multi-Source & 0-1 BFS.</p>`,
    items: [
      { id: "gr-1", title: "Lec 1–2: Graph Intro & Representations (Adj List / Matrix)", note: "Start here!" },
      { id: "gr-3", title: "Lec 3: DFS & BFS in Graphs", note: "Visited array + traversal" },
      { id: "gr-4", title: "Lec 4–5: Detect Cycle in Undirected Graph (DFS + BFS)", note: "Track parent!" },
      { id: "gr-6", title: "Lec 6: Detect Cycle in Directed Graph (DFS)", note: "inRecursion array!" },
      { id: "gr-7", title: "Lec 7–9: Topological Sort (DFS), Kahn's Algo (BFS), Directed Cycle (BFS)", note: "Indegree array" },
      { id: "gr-10", title: "Lec 10–11: Number of Provinces (DFS + BFS)", note: "Connected components" },
      { id: "gr-12", title: "Lec 12–13: Course Schedule I & II (LC 207, 210)", note: "Topo sort in real interviews" },
      { id: "gr-16", title: "Lec 16–17: Is Graph Bipartite? (DFS + BFS)", note: "2-coloring" },
      { id: "gr-18", title: "Lec 18–19 & 39: Disjoint Set Union (DSU) — Rank, Size & Path Compression", note: "Must-know template" },
      { id: "gr-20", title: "Lec 20–22: Cycle using DSU, Satisfiability (LC 990), Network Connected (LC 1319)", note: "DSU applications" },
      { id: "gr-24", title: "Lec 24–27: Dijkstra's Algorithm (Code + Why Priority Queue, not Queue)", note: "Shortest path" },
      { id: "gr-28", title: "Lec 28: Network Delay Time (LC 743)", note: "Google classic" },
      { id: "gr-29", title: "Lec 29–30: Shortest Path Binary Matrix (LC 1091) & Min Effort (LC 1631)", note: "2D Grid Dijkstra" },
      { id: "gr-31", title: "Lec 31–32: Bellman-Ford & Floyd-Warshall", note: "Negative weights & all-pairs" },
      { id: "gr-46", title: "Lec 46–48: Multi-Source BFS + Rotting Oranges (LC 994) + Highest Peak (LC 1765)", note: "Push all sources at t=0" },
      { id: "gr-49", title: "Lec 49–50: 0-1 BFS (deque trick) & Safe Walk Grid (LC 3286)", note: "0-weight front, 1-weight back" },
      { id: "gr-33", title: "Lec 33–37: MST — Prim's + Kruskal's + Min Cost Connect Points (LC 1584)", note: "Spanning trees" },
      { id: "gr-38", title: "Lec 38: Strongly Connected Components (Kosaraju's Algo)", note: "Amazon advanced" }
    ]
  },
  {
    id: "dsa-p5",
    title: "Phase 5: Dynamic Programming — Concepts & Qns (codestorywithMIK)",
    badge: "26 Core Lectures",
    prereq: "Requires: Phase 0 (Recursion & Backtracking)",
    playlistUrl: "https://www.youtube.com/playlist?list=PLpIkg8OmuX-JhFpkhgrAwZRtukO0SkwAt",
    playlistLabel: "Open MIK DP Concepts Playlist (45 videos)",
    conceptHtml: `
      <p><b>Hinglish Formula:</b> Pehle plain <b>Recursion</b> likho -> <code>dp</code> array lagao (<b>Memoization</b>) -> loop mein badlo (<b>Bottom-Up</b>). Har pattern mein yahi 3 steps follow karo!</p>`,
    items: [
      { id: "dp-1", title: "Lec 1–3: DP Roadmap + Fibonacci (LC 509) + Climbing Stairs (LC 70)", note: "Recursion -> Memo -> Bottom Up" },
      { id: "dp-4", title: "Lec 4–8: House Robber I & II (LC 198, 213)", note: "Pick / Skip + Circular trick" },
      { id: "dp-11", title: "Lec 11–12 & 17: Longest Increasing Subsequence (LIS, LC 300)", note: "DP + O(N log N) Patience Sorting" },
      { id: "dp-13", title: "Lec 13–14 & 18: Pair Chain (LC 646), String Chain (LC 1048), Divisible Subset (LC 368)", note: "LIS variants" },
      { id: "dp-19", title: "Lec 19–21: Print LCS & Shortest Common Supersequence (LC 1092)", note: "DP on Strings" },
      { id: "dp-22", title: "Lec 22: Edit Distance (LC 72)", note: "Top DP interview classic" },
      { id: "dp-23", title: "Lec 23–26: Palindromic Substrings (LC 647), LPS (LC 5, 516), Min Insertions (LC 1312)", note: "Palindrome DP blueprint" },
      { id: "dp-27", title: "Lec 27–28: Palindrome Partitioning I & II (LC 131, 132)", note: "Front partitioning" },
      { id: "dp-29", title: "Lec 29–32: DP on Grids Intro + Unique Paths I & II (LC 62, 63)", note: "2D grid DP" },
      { id: "dp-34", title: "Lec 34: Dungeon Game (LC 174)", note: "Reverse grid DP" },
      { id: "dp-36", title: "Lec 36–40: Knapsack Intro + 0/1 Knapsack (Memo -> Bottom Up -> Space Opt)", note: "Core knapsack" },
      { id: "dp-41", title: "Lec 41–45: Subset Sum -> Partition Equal Subset Sum (LC 416) -> Target Sum (LC 494)", note: "Must-know variants" }
    ]
  },
  {
    id: "dsa-p6",
    title: "Phase 6: Codeforces CP-31 Routine (TLE Eliminators)",
    badge: "1 Problem / Day",
    prereq: "Requires: Phase 0 (C++ STL, Math, Bits). Try 25 mins before watching video.",
    conceptHtml: `<p>Start at your current rating tier (800 or 900) and finish 31 problems before moving up.</p>`,
    items: [
      { id: "cf-800", title: "CP-31: 800 Rated Problems (31 videos)", url: "https://www.youtube.com/playlist?list=PLcXpkI9A-RZLDpszcEU9e7gpimdZwe1B_" },
      { id: "cf-900", title: "CP-31: 900 Rated Problems (31 videos)", url: "https://www.youtube.com/playlist?list=PLcXpkI9A-RZJ_ISNA7Ym6-76GUpw9O11R" },
      { id: "cf-1000", title: "CP-31: 1000 Rated Problems (31 videos)", url: "https://www.youtube.com/playlist?list=PLcXpkI9A-RZK5yv-kZFkSROuRfDlkZ9Sj" },
      { id: "cf-1100", title: "CP-31: 1100 Rated Problems (31 videos)", url: "https://www.youtube.com/playlist?list=PLcXpkI9A-RZIpZs9Oq8tkuzc-_blEjCr1" },
      { id: "cf-1200", title: "CP-31: 1200 Rated Problems (31 videos)", url: "https://www.youtube.com/playlist?list=PLcXpkI9A-RZK3SIn1r2g3M8PPrpLmABXP" },
      { id: "cf-1300", title: "CP-31: 1300 Rated Problems (31 videos)", url: "https://www.youtube.com/playlist?list=PLcXpkI9A-RZIKUv4QPuh_U3V5d_DUy9t8" },
      { id: "cf-1400", title: "CP-31: 1400 Rated Problems (31 videos)", url: "https://www.youtube.com/playlist?list=PLcXpkI9A-RZK7pGc07zviX68-Dho57nw2" }
    ]
  }
];

const FULLSTACK_PHASES = [
  {
    id: "fs-w1",
    title: "Week 1: HTTP, CORS, Node.js, Express & Auth",
    badge: "Piyush Garg",
    prereq: "3-Box Note Rule: 1-line Hinglish meaning + 5-line snippet + 2 interview 'Why?' bullets.",
    playlistUrl: "https://www.youtube.com/playlist?list=PLinedj3B30sDby4Al-i13hQJGQoRQDfPo",
    playlistLabel: "Open Piyush Garg — Master NodeJS (48 videos)",
    conceptHtml: `
      <p><b>Hinglish:</b> Node.js single-threaded hai — slow DB/file kaam background ko deta hai (Event Loop). Middleware <code>(req, res, next)</code> guards hote hain. CORS browser lagata hai, Postman nahi.</p>
      <pre>app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.post("/api/notes", requireAuth, (req, res) => {
  const parsed = noteSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
  res.status(201).json({ note: parsed.data });
});</pre>`,
    items: [
      { id: "fs-1", title: "HTTP Methods (GET/POST/PUT/PATCH/DELETE), Status Codes (200,201,400,401,403,404,429,500) & CORS", note: "Know 401 vs 403!" },
      { id: "fs-2", title: "Node.js Event Loop & Non-blocking I/O (Piyush Garg Lec 1–10)", note: "Why heavy CPU loops block Node" },
      { id: "fs-3", title: "Express Routing, Middleware (req, res, next) & Centralized Error Handler", note: "4-arg error middleware (err, req, res, next)" },
      { id: "fs-4", title: "Zod Input Validation & MVC / Service Architecture", note: "routes -> controllers -> services -> db" },
      { id: "fs-5", title: "Build Mini Project Part 1: Notes REST API with JWT + bcrypt + Zod", note: "Code yourself without copying" }
    ]
  },
  {
    id: "fs-w2",
    title: "Week 2: SQL, PostgreSQL & Docker",
    badge: "Apna College + MPrashant + Piyush Garg",
    prereq: "Requires: Week 1 (Express API ready to connect to a real DB)",
    conceptHtml: `
      <p><b>Hinglish:</b> Hamesha <code>$1, $2</code> parameterized queries use karo (SQL injection rokne ke liye) aur <code>pg.Pool</code> use karo. Index reads fast karta hai (O(log N)), writes thoda slow. Transactions (<code>BEGIN / COMMIT / ROLLBACK</code>) atomicity dete hain.</p>
      <pre>const { rows } = await pool.query(
  "SELECT id, title FROM notes WHERE id = $1 AND user_id = $2",
  [noteId, req.user.id] // Prevents SQLi + IDOR!
);</pre>`,
    items: [
      { id: "fs-6", title: "Apna College — SQL Complete Course (3h16m)", url: "https://www.youtube.com/watch?v=hlGoQC332VM", note: "Keys, Joins, GROUP BY, HAVING, Subqueries" },
      { id: "fs-7", title: "MPrashant — Master PostgreSQL (Joins, Indexes, Transactions)", url: "https://www.youtube.com/watch?v=cnzka7kF5Zk", note: "4h47m Hindi" },
      { id: "fs-8", title: "SQLBolt Interactive Practice", url: "https://sqlbolt.com/", note: "Finish all short lessons in 2–3 hrs" },
      { id: "fs-9", title: "Piyush Garg — Docker Part 1 (1h11m) & Part 2 (36m)", url: "https://www.youtube.com/watch?v=31k6AtW-b3Y", note: "Part 2: https://www.youtube.com/watch?v=xPT8mXa-sJg" },
      { id: "fs-10", title: "Build Mini Project Part 2: Move Notes API to PostgreSQL + Docker Compose", note: "Dockerfile + Postgres container + pg.Pool" }
    ]
  },
  {
    id: "fs-w3",
    title: "Week 3: Security (IDOR/SSRF), Redis Caching & FastAPI",
    badge: "Mohit Decodes + Piyush Garg",
    prereq: "Requires: Week 1–2 (Node + Postgres + Docker)",
    conceptHtml: `
      <p><b>Cache-Aside Pattern:</b> Pehle Redis check -> miss toh Postgres -> <code>SETEX</code> with TTL -> return. Write/update pe <code>DEL key</code> (invalidation). <b>IDOR:</b> Ownership check <code>AND user_id = $2</code>. <b>SSRF:</b> Block private IPs before fetching user URLs.</p>`,
    items: [
      { id: "fs-11", title: "Auth Security: bcrypt, Access + Refresh Token Rotation, HttpOnly Cookies", note: "XSS vs CSRF" },
      { id: "fs-12", title: "Redis Cache-Aside + Distributed Rate Limiting", note: "429 Too Many Requests" },
      { id: "fs-13", title: "WebSockets, Streams & Clustering (Remaining Piyush Garg Master NodeJS)", url: "https://www.youtube.com/playlist?list=PLinedj3B30sDby4Al-i13hQJGQoRQDfPo" },
      { id: "fs-14", title: "Mohit Decodes — FastAPI Full Course 2026 (5h53m, Hindi)", url: "https://www.youtube.com/watch?v=fxRCoEUmq8s", note: "Pydantic, CRUD, Auth, Pytest" },
      { id: "fs-15", title: "Build Mini Project Part 3: Add Redis Cache + Rate Limiter + API Tests", note: "Vitest / Pytest" }
    ]
  },
  {
    id: "fs-w4",
    title: "Week 4: React, Redux Toolkit & YC Startup Pillars",
    badge: "CodeWithHarry + Piyush Garg",
    prereq: "Requires: Week 1–3 (Live backend API ready for frontend)",
    conceptHtml: `
      <p><b>YC Full-Stack Extras:</b> TypeScript + Next.js, Prisma/Drizzle cursor pagination, BullMQ + Redis background queues, S3/R2 presigned URLs, HMAC webhooks, Gemini/OpenAI SSE streaming, GitHub Actions CI.</p>`,
    items: [
      { id: "fs-16", title: "CodeWithHarry — React One Shot (2h12m, Hindi)", url: "https://www.youtube.com/watch?v=RGKi6LSPDLU", note: "Components, useState, useEffect + cleanup, keys" },
      { id: "fs-17", title: "React Official Interactive Guide", url: "https://react.dev/learn", note: "Describing UI, Managing State, Escape Hatches" },
      { id: "fs-18", title: "Piyush Garg — React Redux Toolkit (28m)", url: "https://www.youtube.com/watch?v=fxT54eRIsc4", note: "Store, Slice, useSelector, useDispatch" },
      { id: "fs-19", title: "YC Extras: BullMQ Queues, S3 Presigned URLs, SSE AI Streaming, CI/CD", note: "Build into 1 deployed project" },
      { id: "fs-20", title: "Hussein Nasser — Backend Engineering (Deep Dive)", url: "https://www.youtube.com/playlist?list=PLQnljOFTspQUNnO4p00ua_C5mKTfldiYT", note: "Watch 1 video/day for interview depth" }
    ]
  }
];

const ENCRYPTED_PERSONAL_TODO = {
  salt: "Z0iFC/B83nyIbmY4JKcvoQ==",
  iv: "EXdegRf38vgoeBUs",
  ct: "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"
};

let unlockedPrivatePhases = null;

const INTERVIEW_AND_DEADLINES = [
  {
    id: "qa-top8",
    title: "Top 8 Backend Interview Questions (Click to Check Off Practice)",
    badge: "Interview Ready",
    conceptHtml: `
      <ol>
        <li><b>401 vs 403?</b> 401 = unauthenticated (who are you?); 403 = authenticated, but forbidden (no permission).</li>
        <li><b>Revoke stateless JWT?</b> Short Access Token (15m) + DB/Redis-stored Refresh Token rotation + Redis blocklist for urgent revokes.</li>
        <li><b>Slow DB debug?</b> Run <code>EXPLAIN ANALYZE</code>, add missing B-Tree indexes, replace N+1 loops with <code>JOIN</code>, cache hot reads in Redis.</li>
        <li><b>Why bcrypt over SHA-256?</b> SHA-256 is too fast on GPUs; bcrypt/argon2 are intentionally slow + salted.</li>
        <li><b>Prevent double seat/ticket booking at 10k req/s?</b> DB transaction + <code>SELECT ... FOR UPDATE</code> or atomic conditional <code>UPDATE ... WHERE booked = false</code>.</li>
        <li><b>Cache invalidation?</b> Delete/update Redis key (<code>DEL key</code>) when Postgres updates, plus set TTL.</li>
        <li><b>Multi-core Node.js?</b> Run one process per core via PM2 / <code>cluster</code> behind Nginx, or Worker Threads for CPU tasks.</li>
        <li><b>React useEffect infinite loop?</b> Calling <code>setState</code> inside <code>useEffect</code> when that state (or an unstable object) is in the dependency array.</li>
      </ol>`,
    items: [
      { id: "qa-1", title: "Practice explaining 401 vs 403 & JWT Refresh Rotation out loud" },
      { id: "qa-2", title: "Practice explaining SQL Injection ($1), N+1 (JOIN), & Indexes (EXPLAIN ANALYZE)" },
      { id: "qa-3", title: "Practice explaining IDOR + SSRF fixes from your resume" },
      { id: "qa-4", title: "Practice 2-min pitch for your OpenSSF PRs (darnit, gittuf/visualizer, wg-bear)" }
    ]
  }
];

function loadState() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

let checkedState = loadState();

function updateProgress() {
  const allItems = [...DSA_PHASES, ...FULLSTACK_PHASES, ...INTERVIEW_AND_DEADLINES]
    .flatMap((p) => p.items);
  const doneCount = allItems.filter((item) => checkedState[item.id]).length;
  const total = allItems.length;
  const pct = total ? Math.round((doneCount / total) * 100) : 0;
  document.getElementById("progress-label").textContent = `${doneCount} / ${total} completed`;
  document.getElementById("progress-pct").textContent = `${pct}%`;
  document.getElementById("progress-fill").style.width = `${pct}%`;
}

function renderPhases(containerId, phases, query = "") {
  const root = document.getElementById(containerId);
  root.innerHTML = "";
  const q = query.trim().toLowerCase();

  phases.forEach((phase) => {
    const matchingItems = phase.items.filter((item) => {
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        (item.note && item.note.toLowerCase().includes(q)) ||
        phase.title.toLowerCase().includes(q)
      );
    });
    if (matchingItems.length === 0) return;

    const card = document.createElement("article");
    card.className = "phase-card";

    const doneInPhase = phase.items.filter((i) => checkedState[i.id]).length;

    let html = `
      <div class="phase-head">
        <h2 class="phase-title">${phase.title}</h2>
        <span class="badge">${doneInPhase}/${phase.items.length} &middot; ${phase.badge}</span>
      </div>
    `;
    if (phase.prereq) html += `<p class="prereq">${phase.prereq}</p>`;
    if (phase.playlistUrl) {
      html += `<a class="playlist-link" href="${phase.playlistUrl}" target="_blank" rel="noopener noreferrer">${phase.playlistLabel} &rarr;</a>`;
    }
    if (phase.conceptHtml) {
      html += `<details class="concept-box"><summary>Concept &amp; Notes (Hinglish + Demo)</summary>${phase.conceptHtml}</details>`;
    }
    card.innerHTML = html;

    const ul = document.createElement("ul");
    ul.className = "item-list";

    matchingItems.forEach((item) => {
      const li = document.createElement("li");
      li.className = `item${checkedState[item.id] ? " done" : ""}`;

      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = Boolean(checkedState[item.id]);
      cb.addEventListener("change", () => {
        checkedState[item.id] = cb.checked;
        saveState(checkedState);
        renderAll(document.getElementById("search-input").value);
      });

      const body = document.createElement("div");
      body.className = "item-body";

      const title = document.createElement("div");
      title.className = "item-title";
      title.textContent = item.title;
      if (item.url) {
        const a = document.createElement("a");
        a.className = "item-link";
        a.href = item.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = "[Open]";
        title.appendChild(a);
      }
      body.appendChild(title);

      if (item.note) {
        const note = document.createElement("div");
        note.className = "item-note";
        note.textContent = item.note;
        body.appendChild(note);
      }

      if (item.learnHtml) {
        const det = document.createElement("details");
        det.className = "item-learn";
        det.innerHTML = `<summary>Learn Concept &amp; C++ Code</summary>${item.learnHtml}`;
        body.appendChild(det);
      }

      li.appendChild(cb);
      li.appendChild(body);
      ul.appendChild(li);
    });

    card.appendChild(ul);
    root.appendChild(card);
  });
}

function renderAll(query = "") {
  renderPhases("tab-dsa", DSA_PHASES, query);
  renderPhases("tab-fullstack", FULLSTACK_PHASES, query);
  renderPhases("tab-interview", INTERVIEW_AND_DEADLINES, query);
  if (unlockedPrivatePhases) {
    renderPhases("tab-private", unlockedPrivatePhases, query);
  } else {
    document.getElementById("tab-private").innerHTML = "";
  }
  updateProgress();
}

function b64ToBytes(b64) {
  return Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
}

async function decryptPersonalTodo(pin) {
  const enc = new TextEncoder();
  const baseKey = await crypto.subtle.importKey("raw", enc.encode(pin), "PBKDF2", false, ["deriveKey"]);
  const aesKey = await crypto.subtle.deriveKey(
    { name: "PBKDF2", salt: b64ToBytes(ENCRYPTED_PERSONAL_TODO.salt), iterations: 100000, hash: "SHA-256" },
    baseKey,
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"]
  );
  const plainBuf = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: b64ToBytes(ENCRYPTED_PERSONAL_TODO.iv) },
    aesKey,
    b64ToBytes(ENCRYPTED_PERSONAL_TODO.ct)
  );
  return JSON.parse(new TextDecoder().decode(plainBuf));
}

const pinModal = document.getElementById("pin-modal");
const pinInput = document.getElementById("pin-input");
const pinError = document.getElementById("pin-error");
const vaultBtn = document.getElementById("vault-btn");

vaultBtn.addEventListener("click", () => {
  if (unlockedPrivatePhases) {
    unlockedPrivatePhases = null;
    vaultBtn.textContent = "🔒";
    document.querySelector('.tab[data-tab="dsa"]').click();
    renderAll(document.getElementById("search-input").value);
    return;
  }
  pinInput.value = "";
  pinError.textContent = "";
  pinModal.classList.remove("hidden");
  pinInput.focus();
});

document.getElementById("pin-cancel").addEventListener("click", () => {
  pinModal.classList.add("hidden");
});

async function tryUnlock() {
  try {
    unlockedPrivatePhases = await decryptPersonalTodo(pinInput.value.trim());
    pinModal.classList.add("hidden");
    vaultBtn.textContent = "🔓 Lock";
    document.querySelectorAll(".tab").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
    document.getElementById("tab-private").classList.add("active");
    renderAll(document.getElementById("search-input").value);
  } catch {
    pinError.textContent = "Incorrect PIN";
  }
}

document.getElementById("pin-unlock").addEventListener("click", tryUnlock);
pinInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") tryUnlock();
});

document.querySelectorAll(".tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
  });
});

document.getElementById("search-input").addEventListener("input", (e) => {
  renderAll(e.target.value);
});

document.getElementById("reset-btn").addEventListener("click", () => {
  if (!confirm("Reset all checkboxes?")) return;
  checkedState = {};
  saveState(checkedState);
  renderAll(document.getElementById("search-input").value);
});

renderAll();
