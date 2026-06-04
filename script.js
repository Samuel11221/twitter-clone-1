// ================== TWITTER CLONE - COMPLETE SCRIPT ==================

// ====================== LOGIN & SIGNUP ======================
const loginForm = document.getElementById('loginForm');
const googleBtn = document.getElementById('googleBtn');
const appleBtn = document.getElementById('appleBtn');

const signupForm = document.getElementById('signupForm');
const googleSignupBtn = document.getElementById('googleSignupBtn');
const appleSignupBtn = document.getElementById('appleSignupBtn');

if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    window.location.href = 'home.html';
  });
}

if (googleBtn) googleBtn.addEventListener('click', () => fakeAuth('Google', googleBtn));
if (appleBtn) appleBtn.addEventListener('click', () => fakeAuth('Apple', appleBtn));

if (signupForm) {
  signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert("✅ Account created successfully!");
    window.location.href = 'home.html';
  });
}

if (googleSignupBtn) googleSignupBtn.addEventListener('click', () => fakeAuth('Google', googleSignupBtn));
if (appleSignupBtn) appleSignupBtn.addEventListener('click', () => fakeAuth('Apple', appleSignupBtn));

function fakeAuth(provider, btn) {
  btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> ${provider === 'Google' ? 'Signing' : 'Creating'}...`;
  btn.disabled = true;
  setTimeout(() => {
    alert(`✅ ${provider} authentication successful!`);
    window.location.href = 'home.html';
  }, 1400);
}

// ====================== SIDEBAR NAVIGATION ======================
function setupSidebar() {
  const navLinks = document.querySelectorAll('.left-sidebar nav a');
  
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      
      if (href === "#" || href === "") {
        e.preventDefault();
        const text = this.textContent.trim();
        
        if (text.includes("Explore")) alert("🔍 Explore page coming soon...");
        else if (text.includes("Notifications")) alert("🛎️ Notifications page coming soon...");
        else if (text.includes("Messages")) alert("✉️ Messages page coming soon...");
        else if (text.includes("More")) alert("More options coming soon...");
      }
    });
  });
}

// ====================== LOCALSTORAGE HELPERS ======================
function saveToLocalStorage() {
  localStorage.setItem('twitterPosts', JSON.stringify(posts));
}

function loadFromLocalStorage() {
  const savedPosts = localStorage.getItem('twitterPosts');
  if (savedPosts) {
    posts = JSON.parse(savedPosts);
  }
}

// ====================== IMAGE UPLOAD HANDLING ======================
let selectedImage = null;

function setupImageUpload() {
  const imageUpload = document.getElementById('imageUpload');
  const imagePreview = document.getElementById('imagePreview');
  const previewImg = document.getElementById('previewImg');
  const removeImageBtn = document.getElementById('removeImage');

  if (imageUpload) {
    imageUpload.addEventListener('change', function(e) {
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = function(event) {
        selectedImage = event.target.result;
        previewImg.src = selectedImage;
        imagePreview.style.display = 'block';
      };
      reader.readAsDataURL(file);
    });
  }

  if (removeImageBtn) {
    removeImageBtn.addEventListener('click', () => {
      selectedImage = null;
      imagePreview.style.display = 'none';
      if (imageUpload) imageUpload.value = '';
    });
  }
}

// ====================== EDIT PROFILE MODAL ======================
let userProfile = {
  name: "You",
  username: "@yourusername",
  bio: "Building my Twitter clone 🔥 | Learning full-stack development"
};

function saveProfile() {
  localStorage.setItem('userProfile', JSON.stringify(userProfile));
}

function loadProfile() {
  const saved = localStorage.getItem('userProfile');
  if (saved) userProfile = JSON.parse(saved);
}

function setupEditProfile() {
  const editBtn = document.getElementById('editProfileBtn');
  const modal = document.getElementById('editModal');
  const closeModal = document.getElementById('closeModal');
  const cancelEdit = document.getElementById('cancelEdit');
  const saveProfileBtn = document.getElementById('saveProfile');

  if (!editBtn) return;

  editBtn.addEventListener('click', () => {
    document.getElementById('modalName').value = userProfile.name;
    document.getElementById('modalUsername').value = userProfile.username;
    document.getElementById('modalBio').value = userProfile.bio;
    modal.style.display = 'flex';
  });

  const closeModalFunc = () => modal.style.display = 'none';
  
  closeModal.addEventListener('click', closeModalFunc);
  cancelEdit.addEventListener('click', closeModalFunc);

  saveProfileBtn.addEventListener('click', () => {
    userProfile.name = document.getElementById('modalName').value || "You";
    userProfile.username = document.getElementById('modalUsername').value || "@yourusername";
    userProfile.bio = document.getElementById('modalBio').value;
    
    saveProfile();
    alert(`✅ Profile updated successfully!`);
    closeModalFunc();
  });
}

// ====================== NOTIFICATIONS ======================
function setupNotifications() {
  const container = document.getElementById("notificationsContainer");
  if (!container) return;

  const notifications = [
    { icon: "❤️", text: "<strong>Elon Musk</strong> liked your post", time: "2m" },
    { icon: "🔄", text: "<strong>Burna Boy</strong> reposted your post", time: "15m" },
    { icon: "💬", text: "<strong>@techgirl_ng</strong> replied to you: Nice work bro 🔥", time: "1h" },
    { icon: "👥", text: "<strong>@lagosdev</strong> followed you", time: "3h" }
  ];

  let html = '';
  notifications.forEach(notif => {
    html += `
      <div class="notification">
        <div class="notification-icon">${notif.icon}</div>
        <div class="notification-content">
          <p>${notif.text}</p>
          <span class="notification-time">${notif.time}</span>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

// ====================== MESSAGES PAGE ======================
function setupMessages() {
  const chatList = document.getElementById("chatList");
  const chatMessages = document.getElementById("chatMessages");
  const chatHeader = document.getElementById("chatHeader");
  const messageInput = document.getElementById("messageInput");
  const sendMessageBtn = document.getElementById("sendMessageBtn");

  if (!chatList) return;

  const conversations = [
    { id: 1, name: "Elon Musk", handle: "@elonmusk", avatar: "https://via.placeholder.com/40" },
    { id: 2, name: "Burna Boy", handle: "@burnaboygram", avatar: "https://via.placeholder.com/40" },
    { id: 3, name: "Tech Girl", handle: "@techgirl_ng", avatar: "https://via.placeholder.com/40" }
  ];

  let currentChatId = null;

  // Render Chat List
  let html = '';
  conversations.forEach(chat => {
    html += `
      <div class="chat-item" data-id="${chat.id}">
        <img src="${chat.avatar}" alt="" class="chat-avatar">
        <div>
          <strong>${chat.name}</strong><br>
          <small style="color:#71767b;">${chat.handle}</small>
        </div>
      </div>
    `;
  });
  chatList.innerHTML = html;

  // Click on chat
  document.querySelectorAll('.chat-item').forEach(item => {
    item.addEventListener('click', () => {
      currentChatId = parseInt(item.dataset.id);
      const chat = conversations.find(c => c.id === currentChatId);
      
      document.querySelectorAll('.chat-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');

      chatHeader.innerHTML = `
        <img src="${chat.avatar}" alt="" class="chat-avatar">
        <div>
          <strong>${chat.name}</strong><br>
          <small>${chat.handle}</small>
        </div>
      `;

      chatMessages.innerHTML = `
        <div class="message received"><div class="message-bubble">Hey, how far?</div></div>
        <div class="message sent"><div class="message-bubble">I'm good bro, you?</div></div>
        <div class="message received"><div class="message-bubble">I'm solid 🔥</div></div>
      `;
    });
  });

  // Send message
  const sendMessage = () => {
    if (!currentChatId || !messageInput.value.trim()) return;
    
    const newMsg = `
      <div class="message sent">
        <div class="message-bubble">${messageInput.value.trim()}</div>
      </div>
    `;
    chatMessages.innerHTML += newMsg;
    chatMessages.scrollTop = chatMessages.scrollHeight;
    messageInput.value = '';
  };

  sendMessageBtn.addEventListener('click', sendMessage);
  messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
  });
}

// ====================== HOME PAGE FEATURES ======================
let posts = [];

function createPost(text) {
  const newPost = {
    id: Date.now(),
    username: userProfile.name,
    handle: userProfile.username,
    time: "Just now",
    text: text,
    image: selectedImage,
    likes: 0,
    reposts: 0,
    comments: 0,
    liked: false,
    reposted: false,
    commentsList: []
  };
  posts.unshift(newPost);
  selectedImage = null;
  saveToLocalStorage();
  renderPosts();
}

function renderPosts() {
  const container = document.getElementById("postsContainer");
  if (!container) return;

  container.innerHTML = "";

  posts.forEach((post, index) => {
    let commentsHTML = post.commentsList.map(c => `
      <div style="margin:8px 0; padding:10px 14px; background:#16181c; border-radius:12px; font-size:14px;">
        ${c}
      </div>
    `).join('');

    const postHTML = `
      <div class="post" data-index="${index}">
        <img src="https://via.placeholder.com/48" alt="profile" class="avatar">
        <div class="post-content">
          <strong>${post.username}</strong> 
          <span>${post.handle} · ${post.time}</span>
          <p>${post.text}</p>
          
          ${post.image ? `<img src="${post.image}" class="post-image" style="max-width:100%; border-radius:16px; margin:12px 0;">` : ''}
          
          <div class="actions">
            <span class="action-btn comment-btn"><i class="fa-regular fa-comment"></i> ${post.comments}</span>
            <span class="action-btn repost-btn ${post.reposted ? 'reposted' : ''}"><i class="fa-solid fa-retweet"></i> ${post.reposts}</span>
            <span class="action-btn like-btn ${post.liked ? 'liked' : ''}">
              <i class="${post.liked ? 'fa-solid' : 'fa-regular'} fa-heart"></i> 
              <span class="like-count">${post.likes}</span>
            </span>
            <span class="action-btn delete-btn"><i class="fa-solid fa-trash"></i></span>
          </div>

          <div class="comments-section" style="display:none; margin-top:12px; padding-left:10px;">
            <div class="comments-list">${commentsHTML}</div>
            <div style="display:flex; gap:8px; margin-top:10px;">
              <input type="text" class="comment-input" placeholder="Write a comment..." 
                     style="flex:1; background:#16181c; border:none; border-radius:9999px; padding:10px 16px; color:white;">
              <button class="add-comment-btn" style="background:#1d9bf0; color:white; border:none; border-radius:9999px; padding:8px 20px;">Reply</button>
            </div>
          </div>
        </div>
      </div>
    `;
    container.innerHTML += postHTML;
  });

  attachEventListeners();
}

function attachEventListeners() {
  document.querySelectorAll('.like-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const index = parseInt(btn.closest('.post').dataset.index);
      const post = posts[index];
      post.liked = !post.liked;
      post.likes += post.liked ? 1 : -1;
      saveToLocalStorage();
      renderPosts();
    });
  });

  document.querySelectorAll('.repost-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const index = parseInt(btn.closest('.post').dataset.index);
      const post = posts[index];
      post.reposted = !post.reposted;
      post.reposts += post.reposted ? 1 : -1;
      saveToLocalStorage();
      renderPosts();
    });
  });

  document.querySelectorAll('.delete-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (confirm("Delete this post?")) {
        const index = parseInt(btn.closest('.post').dataset.index);
        posts.splice(index, 1);
        saveToLocalStorage();
        renderPosts();
      }
    });
  });

  document.querySelectorAll('.comment-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const section = btn.closest('.post').querySelector('.comments-section');
      section.style.display = section.style.display === 'none' ? 'block' : 'none';
    });
  });

  document.querySelectorAll('.add-comment-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const postEl = btn.closest('.post');
      const index = parseInt(postEl.dataset.index);
      const input = postEl.querySelector('.comment-input');
      const text = input.value.trim();
      if (text) {
        posts[index].commentsList.push(text);
        posts[index].comments++;
        saveToLocalStorage();
        input.value = '';
        renderPosts();
      }
    });
  });
}

// ====================== INITIALIZE EVERYTHING ======================
document.addEventListener("DOMContentLoaded", () => {
  loadProfile();
  loadFromLocalStorage();
  
  setupSidebar();
  setupImageUpload();
  setupEditProfile();
  setupNotifications();
  setupMessages();           // ← Messages setup added

  // Home Page Posting
  const tweetBtn = document.getElementById("tweetBtn");
  const postInput = document.getElementById("postInput");

  if (tweetBtn && postInput) {
    tweetBtn.addEventListener("click", () => {
      const text = postInput.value.trim();
      if (text) {
        createPost(text);
        postInput.value = "";
      } else {
        alert("Please write something!");
      }
    });
  }
    // Final polish: Close modals when pressing ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === "Escape") {
      const modals = document.querySelectorAll('.modal');
      modals.forEach(modal => {
        if (modal.style.display !== 'none') {
          modal.style.display = 'none';
        }
      });
    }
  });

  // Sample Posts (only if no saved posts)
  if (document.getElementById("postsContainer") && posts.length === 0) {
    posts = [{
      id: 1,
      username: "Elon Musk",
      handle: "@elonmusk",
      time: "2h",
      text: "The future is going to be wild. Buckle up.",
      image: null,
      likes: 45200,
      reposts: 3200,
      comments: 890,
      liked: false,
      reposted: false,
      commentsList: ["This is facts 🔥"]
    }];
    saveToLocalStorage();
  }

  if (document.getElementById("postsContainer")) {
    renderPosts();
  }
});