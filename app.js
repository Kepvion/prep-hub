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

const AI_ENGINEER_PHASES = [
  {
    id: "ai-fund",
    title: "Part 1: AI Fundamentals Decoded in 5 Minutes (codestorywithMIK)",
    badge: "13 Short Videos",
    prereq: "Watch First: Short 5-15 min conceptual videos before writing any AI code.",
    playlistUrl: "https://www.youtube.com/playlist?list=PLUqOqHuQynYk",
    playlistLabel: "Open AI Fundamentals Playlist (13 videos)",
    conceptHtml: `<p><b>Hinglish:</b> Interview mein sabse zyada yahi poochte hain — Tokens, Embeddings, Vector DB, RAG, Attention (Q/K/V), Temperature &amp; Hallucinations.</p>`,
    items: [
      { id: "ai-f1", title: "Lec 1-3: How LLMs Work, Tokens & Embeddings", note: "What tokens & cosine similarity mean" },
      { id: "ai-f2", title: "Lec 4-5: Vector Databases & What is RAG?", note: "Giving LLMs your private docs/data" },
      { id: "ai-f3", title: "Lec 6-9: Transformers, Q/K/V Self-Attention & Context Windows", note: "Why long contexts get slow" },
      { id: "ai-f4", title: "Lec 10-13: Parameters, Fine-Tuning, Hallucinations & LangChain/LangGraph", note: "When to prompt vs RAG vs fine-tune" }
    ]
  },
  {
    id: "ai-proj1",
    title: "Part 2: Python + Ollama Agent & Tool Calling (codestorywithMIK)",
    badge: "Lec 1-12",
    prereq: "Requires: Part 1 + Python basics. Runs 100% free locally using Ollama!",
    playlistUrl: "https://www.youtube.com/playlist?list=PLGSKQmIKK2zQ",
    playlistLabel: "Open Build Real AI Projects Playlist (22 videos)",
    conceptHtml: `<p><b>Hinglish:</b> Local <b>Ollama</b> (<code>qwen3:4b</code>) pe OpenAI-style API se agent banana: conversation memory, system prompt, tool/function calling, multi-tool chaining, aur ChatGPT-style word-by-word streaming.</p>`,
    items: [
      { id: "ai-p1", title: "Lec 1-3: Roadmap, VS Code + Python + Ollama Setup & First Assistant", note: "Local LLM with OpenAI client style" },
      { id: "ai-p2", title: "Lec 4-6: Chat Loop, Conversation Memory & System Prompt", note: "Context window management" },
      { id: "ai-p3", title: "Lec 7-9: Tool Calling, Weather API Tool & Chained Multi-Tool Agents", note: "Core AI Engineer interview pattern" },
      { id: "ai-p4", title: "Lec 10-12: Debug Logging, Word-by-Word Streaming & Ctrl+C Handling", note: "Real-time CLI/API UX" }
    ]
  },
  {
    id: "ai-proj2",
    title: "Part 3: RAG from Scratch, ChromaDB, Persistent Memory & FastMCP",
    badge: "Lec 13-22",
    prereq: "Apply these inside DepPulse instead of just cloning ai-agent-ollama!",
    conceptHtml: `<p><b>Hinglish:</b> Pehle pure Python mein embeddings + cosine similarity + chunking se RAG banao, phir <b>ChromaDB</b> use karo, aur end mein apna <b>FastMCP Server &amp; Client</b> banao.</p>`,
    items: [
      { id: "ai-p5", title: "Lec 13-16: RAG from Scratch (Embeddings, Cosine Similarity, Chunking, Tool)", note: "Build vector search without magic frameworks" },
      { id: "ai-p6", title: "Lec 17-18: ChromaDB Vector Store & Persistent Save/Resume Chat Memory", note: "Production RAG basics" },
      { id: "ai-p7", title: "Lec 19-22: What is MCP? Build FastMCP Server (with RAG) + MCP Client", note: "Model Context Protocol in Python" }
    ]
  }
];

const ENCRYPTED_PERSONAL_TODO = {
  salt: "Z0iFC/B83nyIbmY4JKcvoQ==",
  iv: "EXdegRf38vgoeBUs",
  ct: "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"
};

const ENCRYPTED_BUILDER_TODO = {"salt":"ANoGuRpLL9KyDcKa+J1p5w==","iv":"SW2PsEBpXREg3Ydr","ct":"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"};

let unlockedPrivatePhases = null;
let unlockedBuilderData = null;
let activeBuilderTab = "deppulse";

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
const THEME_KEY = "priyanka_prep_theme_v2";
const PINNED_KEY = "priyanka_prep_pinned_v1";
let hideDone = false;

function loadPinned() {
  try {
    return JSON.parse(localStorage.getItem(PINNED_KEY) || "[]");
  } catch {
    return [];
  }
}
let pinnedIds = loadPinned();

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add("hidden"), 2400);
}

function updateProgress() {
  const allItems = [...DSA_PHASES, ...FULLSTACK_PHASES, ...AI_ENGINEER_PHASES, ...INTERVIEW_AND_DEADLINES]
    .flatMap((p) => p.items);
  const doneCount = allItems.filter((item) => checkedState[item.id]).length;
  const total = allItems.length;
  const pct = total ? Math.round((doneCount / total) * 100) : 0;
  document.getElementById("progress-label").textContent = `${doneCount} / ${total} completed`;
  document.getElementById("progress-pct").textContent = `${pct}%`;
  document.getElementById("progress-fill").style.width = `${pct}%`;

  const xp = doneCount * 10;
  const lvl = Math.floor(xp / 100) + 1;
  document.getElementById("xp-badge").textContent = `${xp} XP · Lv ${lvl}`;
}

function renderPinnedFocus() {
  const box = document.getElementById("pinned-focus");
  const pool = [...DSA_PHASES, ...FULLSTACK_PHASES, ...AI_ENGINEER_PHASES, ...INTERVIEW_AND_DEADLINES];
  if (unlockedPrivatePhases) pool.push(...unlockedPrivatePhases);
  if (unlockedBuilderData) {
    Object.values(unlockedBuilderData).forEach((arr) => pool.push(...arr));
  }
  const allById = new Map(pool.flatMap((p) => p.items).map((i) => [i.id, i]));
  const items = pinnedIds.map((id) => allById.get(id)).filter(Boolean);
  if (items.length === 0) {
    box.classList.add("hidden");
    box.innerHTML = "";
    return;
  }
  box.classList.remove("hidden");
  box.innerHTML = `<div class="pinned-head"><h3>🎯 Right Now Focus (${items.length}/3)</h3><button id="clear-pins" class="btn-mini" type="button">Clear</button></div>`;
  const ul = document.createElement("ul");
  ul.className = "item-list";
  items.forEach((item) => {
    const li = document.createElement("li");
    li.className = `item${checkedState[item.id] ? " done" : ""}`;
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = Boolean(checkedState[item.id]);
    cb.addEventListener("change", () => {
      checkedState[item.id] = cb.checked;
      saveState(checkedState);
      if (cb.checked) showToast("+10 XP! Nice focus 🔥");
      renderAll(document.getElementById("search-input").value);
    });
    const body = document.createElement("div");
    body.className = "item-body";
    body.innerHTML = `<div class="item-title">${item.title}</div>`;
    const unpin = document.createElement("button");
    unpin.className = "pin-btn pinned";
    unpin.type = "button";
    unpin.textContent = "✕";
    unpin.addEventListener("click", () => {
      pinnedIds = pinnedIds.filter((x) => x !== item.id);
      localStorage.setItem(PINNED_KEY, JSON.stringify(pinnedIds));
      renderAll(document.getElementById("search-input").value);
    });
    li.append(cb, body, unpin);
    ul.appendChild(li);
  });
  box.appendChild(ul);
  document.getElementById("clear-pins").addEventListener("click", () => {
    pinnedIds = [];
    localStorage.setItem(PINNED_KEY, "[]");
    renderAll(document.getElementById("search-input").value);
  });
}

function renderPhases(containerId, phases, query = "") {
  const root = document.getElementById(containerId);
  root.innerHTML = "";
  const q = query.trim().toLowerCase();

  phases.forEach((phase) => {
    const matchingItems = phase.items.filter((item) => {
      if (hideDone && checkedState[item.id]) return false;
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
    const phasePct = phase.items.length ? Math.round((doneInPhase / phase.items.length) * 100) : 0;

    let html = `
      <div class="phase-head">
        <h2 class="phase-title">${phase.title}</h2>
        <span class="badge">${doneInPhase}/${phase.items.length} &middot; ${phase.badge}</span>
      </div>
      <div class="phase-mini-bar"><div class="phase-mini-fill" style="width:${phasePct}%"></div></div>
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
        if (cb.checked) showToast("+10 XP! Keep going 🚀");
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

      const isPinned = pinnedIds.includes(item.id);
      const pinBtn = document.createElement("button");
      pinBtn.type = "button";
      pinBtn.className = `pin-btn${isPinned ? " pinned" : ""}`;
      pinBtn.title = isPinned ? "Unpin from Focus" : "Pin to Right Now Focus (max 3)";
      pinBtn.textContent = "🎯";
      pinBtn.addEventListener("click", () => {
        if (pinnedIds.includes(item.id)) {
          pinnedIds = pinnedIds.filter((x) => x !== item.id);
        } else {
          if (pinnedIds.length >= 3) {
            showToast("Max 3 focus tasks! Unpin one first.");
            return;
          }
          pinnedIds = [...pinnedIds, item.id];
          showToast("Pinned to Right Now Focus 🎯");
        }
        localStorage.setItem(PINNED_KEY, JSON.stringify(pinnedIds));
        renderAll(document.getElementById("search-input").value);
      });

      li.appendChild(cb);
      li.appendChild(body);
      li.appendChild(pinBtn);
      ul.appendChild(li);
    });

    card.appendChild(ul);
    root.appendChild(card);
  });
}

function renderAll(query = "") {
  renderPinnedFocus();
  renderPhases("tab-dsa", DSA_PHASES, query);
  renderPhases("tab-fullstack", FULLSTACK_PHASES, query);
  renderPhases("tab-ai", AI_ENGINEER_PHASES, query);
  renderPhases("tab-interview", INTERVIEW_AND_DEADLINES, query);
  if (unlockedPrivatePhases) {
    renderPhases("tab-private", unlockedPrivatePhases, query);
  } else if (unlockedBuilderData) {
    const privRoot = document.getElementById("tab-private");
    privRoot.innerHTML = "";
    const bar = document.createElement("div");
    bar.className = "subtabs";
    [["deppulse", "DepPulse"], ["ssrflab", "SSRF-Lab"], ["portfolio", "Portfolio"]].forEach(([key, label]) => {
      const b = document.createElement("button");
      b.className = "subtab" + (activeBuilderTab === key ? " active" : "");
      b.textContent = label;
      b.addEventListener("click", () => {
        activeBuilderTab = key;
        renderAll(document.getElementById("search-input").value);
      });
      bar.appendChild(b);
    });
    const listWrap = document.createElement("div");
    listWrap.id = "builder-list-wrap";
    privRoot.appendChild(bar);
    privRoot.appendChild(listWrap);
    renderPhases("builder-list-wrap", unlockedBuilderData[activeBuilderTab], query);
  } else {
    document.getElementById("tab-private").innerHTML = "";
  }
  updateProgress();
}

function b64ToBytes(b64) {
  return Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
}

async function decryptPayload(blob, pin) {
  const enc = new TextEncoder();
  const baseKey = await crypto.subtle.importKey("raw", enc.encode(pin), "PBKDF2", false, ["deriveKey"]);
  const aesKey = await crypto.subtle.deriveKey(
    { name: "PBKDF2", salt: b64ToBytes(blob.salt), iterations: 100000, hash: "SHA-256" },
    baseKey,
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"]
  );
  const plainBuf = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: b64ToBytes(blob.iv) },
    aesKey,
    b64ToBytes(blob.ct)
  );
  return JSON.parse(new TextDecoder().decode(plainBuf));
}

const pinModal = document.getElementById("pin-modal");
const pinInput = document.getElementById("pin-input");
const pinError = document.getElementById("pin-error");
const vaultBtn = document.getElementById("vault-btn");

vaultBtn.addEventListener("click", () => {
  if (unlockedPrivatePhases || unlockedBuilderData) {
    unlockedPrivatePhases = null;
    unlockedBuilderData = null;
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
  const pin = pinInput.value.trim();
  unlockedPrivatePhases = null;
  unlockedBuilderData = null;
  try {
    unlockedPrivatePhases = await decryptPayload(ENCRYPTED_PERSONAL_TODO, pin);
  } catch {
    try {
      unlockedBuilderData = await decryptPayload(ENCRYPTED_BUILDER_TODO, pin);
    } catch {
      pinError.textContent = "Incorrect PIN";
      return;
    }
  }
  pinModal.classList.add("hidden");
  vaultBtn.textContent = "🔓 Lock";
  document.querySelectorAll(".tab").forEach((b) => b.classList.remove("active"));
  document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
  document.getElementById("tab-private").classList.add("active");
  renderAll(document.getElementById("search-input").value);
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

// Theme switcher
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(THEME_KEY, theme);
  document.querySelectorAll(".theme-dot").forEach((b) => {
    b.classList.toggle("active", b.dataset.theme === theme);
  });
}
applyTheme(localStorage.getItem(THEME_KEY) || "notion");
document.querySelectorAll(".theme-dot").forEach((b) => {
  b.addEventListener("click", () => applyTheme(b.dataset.theme));
});

// Hide Done toggle
const hideDoneBtn = document.getElementById("hide-done-btn");
hideDoneBtn.addEventListener("click", () => {
  hideDone = !hideDone;
  hideDoneBtn.classList.toggle("active-toggle", hideDone);
  hideDoneBtn.textContent = hideDone ? "Show All" : "Hide Done";
  renderAll(document.getElementById("search-input").value);
});

// Pomodoro Focus Timer
const PRESETS = [
  { label: "25m", mode: "FOCUS", secs: 25 * 60 },
  { label: "50m", mode: "DEEP", secs: 50 * 60 },
  { label: "5m", mode: "BREAK", secs: 5 * 60 },
];
let presetIdx = 0;
let remainingSecs = PRESETS[0].secs;
let timerInterval = null;

function playChime() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(660, ctx.currentTime);
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.6);
  } catch {}
}

function updateTimerUI() {
  const m = String(Math.floor(remainingSecs / 60)).padStart(2, "0");
  const s = String(remainingSecs % 60).padStart(2, "0");
  document.getElementById("timer-display").textContent = `${m}:${s}`;
  document.getElementById("timer-mode").textContent = PRESETS[presetIdx].mode;
  document.getElementById("timer-preset").textContent = PRESETS[presetIdx].label;
  document.getElementById("timer-toggle").textContent = timerInterval ? "Pause" : "Start";
}

document.getElementById("timer-toggle").addEventListener("click", () => {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  } else {
    timerInterval = setInterval(() => {
      if (remainingSecs > 0) {
        remainingSecs -= 1;
        updateTimerUI();
      } else {
        clearInterval(timerInterval);
        timerInterval = null;
        playChime();
        showToast(`${PRESETS[presetIdx].mode} session complete! 🎉`);
        updateTimerUI();
      }
    }, 1000);
  }
  updateTimerUI();
});

document.getElementById("timer-preset").addEventListener("click", () => {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  presetIdx = (presetIdx + 1) % PRESETS.length;
  remainingSecs = PRESETS[presetIdx].secs;
  updateTimerUI();
});

document.getElementById("timer-reset").addEventListener("click", () => {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  remainingSecs = PRESETS[presetIdx].secs;
  updateTimerUI();
});

updateTimerUI();
renderAll();
