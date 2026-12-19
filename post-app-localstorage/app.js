const STORAGE_KEY = "pulsefeed_posts_v1";
const CATEGORIES = ["All", "General", "Campus", "Design", "Coding"];

const STORIES = [
    { label: "Campus", title: "Lab notes & coffee", bg: "linear-gradient(160deg, #1877f2, #00c6ff)" },
    { label: "Design", title: "Clean grids", bg: "linear-gradient(160deg, #e1306c, #f77737)" },
    { label: "Coding", title: "DOM state wins", bg: "linear-gradient(160deg, #11998e, #38ef7d)" },
    { label: "General", title: "Sunday reset", bg: "linear-gradient(160deg, #4776e6, #8e54e9)" }
];

const SEED_POSTS = [
    {
        id: "p-101",
        author: "Aniqa Fatani",
        category: "Campus",
        caption: "Wrapped up anatomy review before evening classes. Keeping flashcards short makes a huge difference.",
        image: "",
        tags: ["study", "campus", "routine"],
        likes: 14,
        liked: false,
        saved: true,
        comments: [
            { id: "c-1", author: "Iqra", text: "Save those diagrams for the weekend group check." }
        ],
        createdAt: Date.now() - 5400000
    },
    {
        id: "p-102",
        author: "Zoya",
        category: "Design",
        caption: "Testing softer spacing and pill filters so the feed feels calm even with lots of updates.",
        image: "",
        tags: ["ui", "feed"],
        likes: 9,
        liked: false,
        saved: false,
        comments: [],
        createdAt: Date.now() - 2400000
    }
];

let posts = [];
let activeTab = "feed";
let activeCategory = "All";
let editingId = null;
const expandedComments = new Set();

function readStorage() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw === null) {
            posts = SEED_POSTS.slice();
            writeStorage();
            return;
        }
        const parsed = JSON.parse(raw);
        posts = Array.isArray(parsed) ? parsed : [];
    } catch {
        posts = SEED_POSTS.slice();
        writeStorage();
    }
}

function writeStorage() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
    } catch {
        showToast("Unable to save more items.");
    }
}

function switchTab(tab) {
    activeTab = tab;
    document.getElementById("tab-feed").classList.toggle("active", tab === "feed");
    document.getElementById("tab-saved").classList.toggle("active", tab === "saved");
    renderFeed();
}

function selectCategory(cat) {
    activeCategory = cat;
    renderFilters();
    renderFeed();
}

function applyTagFilter(tag) {
    const input = document.getElementById("search-input");
    input.value = tag;
    renderFeed();
}

function openComposer(postId = null) {
    const modal = document.getElementById("composer-modal");
    const form = document.getElementById("post-form");
    editingId = postId;

    if (postId) {
        const post = posts.find((p) => p.id === postId);
        if (!post) return;
        document.getElementById("modal-title").textContent = "Edit Post";
        document.getElementById("submit-btn").textContent = "Save";
        document.getElementById("post-author").value = post.author;
        document.getElementById("post-category").value = post.category;
        document.getElementById("post-caption").value = post.caption;
        document.getElementById("post-image").value = post.image || "";
        document.getElementById("post-tags").value = (post.tags || []).join(", ");
    } else {
        document.getElementById("modal-title").textContent = "Create Post";
        document.getElementById("submit-btn").textContent = "Post";
        form.reset();
        document.getElementById("post-author").value = "Aniqa Fatani";
    }

    modal.classList.remove("hidden");
    document.getElementById("post-caption").focus();
}

function closeComposer() {
    editingId = null;
    document.getElementById("composer-modal").classList.add("hidden");
}

function handleBackdropClick(e) {
    if (e.target.id === "composer-modal") {
        closeComposer();
    }
}

function handlePostSubmit(e) {
    e.preventDefault();

    const author = document.getElementById("post-author").value.trim() || "Aniqa Fatani";
    const category = document.getElementById("post-category").value;
    const caption = document.getElementById("post-caption").value.trim();
    const image = sanitizeHttpUrl(document.getElementById("post-image").value.trim());
    const tags = document.getElementById("post-tags").value
        .split(",")
        .map((t) => t.replace(/^#/, "").trim().toLowerCase())
        .filter(Boolean)
        .slice(0, 6);

    if (!caption) return;

    if (editingId) {
        posts = posts.map((p) =>
            p.id === editingId
                ? { ...p, author, category, caption, image, tags, edited: true }
                : p
        );
        showToast("Post updated");
    } else {
        posts.unshift({
            id: `p-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            author,
            category,
            caption,
            image,
            tags,
            likes: 0,
            liked: false,
            saved: false,
            comments: [],
            createdAt: Date.now()
        });
        showToast("Posted");
    }

    writeStorage();
    closeComposer();
    renderAll();
}

function deletePost(id) {
    posts = posts.filter((p) => p.id !== id);
    expandedComments.delete(id);
    writeStorage();
    renderAll();
    showToast("Post removed");
}

function toggleLike(id) {
    posts = posts.map((p) => {
        if (p.id !== id) return p;
        const liked = !p.liked;
        return { ...p, liked, likes: Math.max(0, (p.likes || 0) + (liked ? 1 : -1)) };
    });
    writeStorage();
    renderAll();
}

function toggleSave(id) {
    posts = posts.map((p) => (p.id === id ? { ...p, saved: !p.saved } : p));
    writeStorage();
    renderAll();
}

function toggleComments(id) {
    if (expandedComments.has(id)) expandedComments.delete(id);
    else expandedComments.add(id);
    renderFeed();
}

function submitComment(e, postId) {
    e.preventDefault();
    const input = document.getElementById(`c-input-${postId}`);
    const text = input.value.trim();
    if (!text) return;

    posts = posts.map((p) => {
        if (p.id !== postId) return p;
        const comments = Array.isArray(p.comments) ? p.comments.slice() : [];
        comments.push({ id: `c-${Date.now()}`, author: "Aniqa", text });
        return { ...p, comments };
    });

    expandedComments.add(postId);
    writeStorage();
    renderFeed();
}

function sharePost(id) {
    const post = posts.find((p) => p.id === id);
    if (!post) return;
    if (navigator.clipboard) {
        navigator.clipboard.writeText(post.caption).catch(() => {});
    }
    showToast("Caption copied");
}

function getVisiblePosts() {
    const q = document.getElementById("search-input").value.trim().toLowerCase();
    return posts.filter((p) => {
        if (activeTab === "saved" && !p.saved) return false;
        if (activeCategory !== "All" && p.category !== activeCategory) return false;
        if (!q) return true;
        const blob = `${p.author} ${p.category} ${p.caption} ${(p.tags || []).join(" ")}`.toLowerCase();
        return blob.includes(q);
    });
}

function renderStories() {
    const el = document.getElementById("stories-strip");
    el.innerHTML = STORIES.map((s) => `
        <button type="button" class="story-chip" style="background:${s.bg}" onclick="selectCategory('${escapeAttr(s.label)}')">
            <span>${escapeHtml(s.label)}</span>
            <strong>${escapeHtml(s.title)}</strong>
        </button>
    `).join("");
}

function renderFilters() {
    const el = document.getElementById("filter-bar");
    el.innerHTML = CATEGORIES.map((cat) => `
        <button type="button" class="filter-pill ${cat === activeCategory ? "active" : ""}" onclick="selectCategory('${escapeAttr(cat)}')">
            ${escapeHtml(cat)}
        </button>
    `).join("");
}

function renderStats() {
    document.getElementById("count-posts").textContent = posts.length;
    document.getElementById("count-likes").textContent = posts.reduce((sum, p) => sum + (p.likes || 0), 0);
    document.getElementById("count-saved").textContent = posts.filter((p) => p.saved).length;
}

function renderTrending() {
    const counts = {};
    posts.forEach((p) => {
        (p.tags || []).forEach((t) => {
            counts[t] = (counts[t] || 0) + 1;
        });
    });

    const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 6);
    const el = document.getElementById("trending-topics");

    if (!sorted.length) {
        el.innerHTML = `<div class="post-sub">No tags yet</div>`;
        return;
    }

    el.innerHTML = sorted.map(([tag, count]) => `
        <button type="button" class="topic-item" onclick="applyTagFilter('${escapeAttr(tag)}')">
            <span>#${escapeHtml(tag)}</span>
            <span>${count}</span>
        </button>
    `).join("");
}

function renderFeed() {
    const el = document.getElementById("posts-feed");
    const items = getVisiblePosts();

    if (!items.length) {
        el.innerHTML = `<div class="empty-card">Nothing here yet. Tap <strong>+ Create Post</strong> to share something.</div>`;
        return;
    }

    el.innerHTML = items.map((p) => {
        const initials = getInitials(p.author);
        const comments = p.comments || [];
        const isOpen = expandedComments.has(p.id);
        const timeText = timeAgo(p.createdAt) + (p.edited ? " · Edited" : "");

        const tagsHtml = (p.tags || []).length
            ? `<div class="post-tags">${p.tags.map((t) => `<button type="button" class="tag-chip" onclick="applyTagFilter('${escapeAttr(t)}')">#${escapeHtml(t)}</button>`).join("")}</div>`
            : "";

        const photoHtml = p.image
            ? `<img class="post-photo" src="${escapeAttr(p.image)}" alt="Post photo" onerror="this.style.display='none'">`
            : "";

        const commentsHtml = isOpen
            ? `<div class="comments-wrap">
                ${comments.map((c) => `<div class="comment-row"><strong>${escapeHtml(c.author)}</strong>${escapeHtml(c.text)}</div>`).join("")}
                <form class="comment-form" onsubmit="submitComment(event, '${escapeAttr(p.id)}')">
                    <input id="c-input-${escapeAttr(p.id)}" type="text" maxlength="220" placeholder="Write a comment..." required>
                    <button type="submit">Post</button>
                </form>
               </div>`
            : "";

        return `
            <article class="post-card">
                <div class="post-header">
                    <div class="post-user">
                        <div class="avatar-sm">${escapeHtml(initials)}</div>
                        <div>
                            <div class="post-author">${escapeHtml(p.author)}</div>
                            <div class="post-sub">${escapeHtml(p.category)} · ${timeText}</div>
                        </div>
                    </div>
                    <div class="post-menu">
                        <button type="button" class="menu-btn" onclick="openComposer('${escapeAttr(p.id)}')">Edit</button>
                        <button type="button" class="menu-btn" onclick="deletePost('${escapeAttr(p.id)}')">Delete</button>
                    </div>
                </div>

                <p class="post-caption">${escapeHtml(p.caption)}</p>
                ${tagsHtml}
                ${photoHtml}

                <div class="post-stats">
                    <span>${p.likes || 0} likes</span>
                    <span>${comments.length} comments</span>
                </div>

                <div class="post-actions">
                    <button type="button" class="action-btn ${p.liked ? "liked" : ""}" onclick="toggleLike('${escapeAttr(p.id)}')">
                        ${p.liked ? "♥ Liked" : "♡ Like"}
                    </button>
                    <button type="button" class="action-btn" onclick="toggleComments('${escapeAttr(p.id)}')">
                        Comment
                    </button>
                    <button type="button" class="action-btn ${p.saved ? "saved" : ""}" onclick="toggleSave('${escapeAttr(p.id)}')">
                        ${p.saved ? "Saved" : "Save"}
                    </button>
                </div>

                ${commentsHtml}
            </article>
        `;
    }).join("");
}

function renderAll() {
    renderStats();
    renderTrending();
    renderFeed();
}

function getInitials(name) {
    return name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("") || "PF";
}

function sanitizeHttpUrl(raw) {
    if (!raw) return "";
    try {
        const u = new URL(raw);
        return u.protocol === "http:" || u.protocol === "https:" ? u.href : "";
    } catch {
        return "";
    }
}

function timeAgo(ts) {
    const mins = Math.max(1, Math.floor((Date.now() - ts) / 60000));
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    return `${Math.floor(hrs / 24)}d ago`;
}

function escapeHtml(s) {
    return String(s)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}

function escapeAttr(s) {
    return escapeHtml(s);
}

let toastTimer = null;
function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2000);
}

readStorage();
renderStories();
renderFilters();
renderAll();