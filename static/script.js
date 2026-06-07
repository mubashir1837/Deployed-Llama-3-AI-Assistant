document.addEventListener('DOMContentLoaded', () => {
    const chatForm = document.getElementById('chat-form');
    const messageInput = document.getElementById('message-input');
    const chatContainer = document.getElementById('chat-container');

    // Auto-resize textarea
    messageInput.addEventListener('input', function() {
        this.style.height = 'auto';
        this.style.height = (this.scrollHeight) + 'px';
        if (this.value === '') {
            this.style.height = 'auto';
        }
    });

    // Handle Enter key to send (Shift+Enter for new line)
    messageInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            chatForm.dispatchEvent(new Event('submit'));
        }
    });

    chatForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const message = messageInput.value.trim();
        if (!message) return;

        // Add user message to UI
        addMessage(message, 'user');
        
        // Reset input
        messageInput.value = '';
        messageInput.style.height = 'auto';

        // Add typing indicator
        const typingId = addTypingIndicator();

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message })
            });

            const data = await response.json();
            
            // Remove typing indicator
            removeMessage(typingId);

            if (response.ok) {
                addMessage(data.response, 'ai');
            } else {
                addMessage(`Error: ${data.detail || 'Something went wrong.'}`, 'ai');
            }
        } catch (error) {
            removeMessage(typingId);
            addMessage('Network error. Please make sure the backend is running.', 'ai');
        }
    });

    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}`;
        
        const avatarDiv = document.createElement('div');
        avatarDiv.className = 'avatar';
        avatarDiv.innerHTML = sender === 'user' ? '<i class="ph ph-user"></i>' : '<i class="ph ph-sparkle"></i>';
        
        const contentContainer = document.createElement('div');
        contentContainer.className = 'message-body';

        const contentDiv = document.createElement('div');
        contentDiv.className = 'content';
        
        if (sender === 'ai') {
            // Parse Markdown for AI responses
            contentDiv.innerHTML = marked.parse(text);
            
            // Inject copy buttons for code blocks
            const preBlocks = contentDiv.querySelectorAll('pre');
            preBlocks.forEach((pre) => {
                const wrapper = document.createElement('div');
                wrapper.className = 'code-wrapper';
                pre.parentNode.insertBefore(wrapper, pre);
                
                const header = document.createElement('div');
                header.className = 'code-header';
                
                // Get language if provided
                const codeNode = pre.querySelector('code');
                let langText = 'Code';
                if (codeNode && codeNode.className) {
                    const match = codeNode.className.match(/language-(\w+)/);
                    if (match) langText = match[1];
                }

                header.innerHTML = `
                    <span class="code-lang">${langText}</span>
                    <button class="copy-code-btn" title="Copy code"><i class="ph ph-copy"></i> Copy</button>
                `;
                
                const copyBtn = header.querySelector('.copy-code-btn');
                copyBtn.addEventListener('click', () => {
                    navigator.clipboard.writeText(pre.innerText).then(() => {
                        copyBtn.innerHTML = '<i class="ph ph-check"></i> Copied!';
                        setTimeout(() => copyBtn.innerHTML = '<i class="ph ph-copy"></i> Copy', 2000);
                    });
                });

                wrapper.appendChild(header);
                wrapper.appendChild(pre);
            });
            
        } else {
            // Securely add user text
            const tempDiv = document.createElement('div');
            tempDiv.textContent = text;
            const formattedText = tempDiv.innerHTML.replace(/\n/g, '<br>');
            contentDiv.innerHTML = `<p>${formattedText}</p>`;
        }
        
        contentContainer.appendChild(contentDiv);

        // Add overall message copy button for AI
        if (sender === 'ai') {
            const actionBar = document.createElement('div');
            actionBar.className = 'action-bar';
            
            const copyMsgBtn = document.createElement('button');
            copyMsgBtn.className = 'msg-action-btn';
            copyMsgBtn.title = 'Copy response text';
            copyMsgBtn.innerHTML = '<i class="ph ph-copy"></i> Copy text';
            
            copyMsgBtn.addEventListener('click', () => {
                navigator.clipboard.writeText(text).then(() => {
                    copyMsgBtn.innerHTML = '<i class="ph ph-check"></i> Copied!';
                    setTimeout(() => copyMsgBtn.innerHTML = '<i class="ph ph-copy"></i> Copy text', 2000);
                });
            });
            
            actionBar.appendChild(copyMsgBtn);
            contentContainer.appendChild(actionBar);
        }

        messageDiv.appendChild(avatarDiv);
        messageDiv.appendChild(contentContainer);
        
        chatContainer.appendChild(messageDiv);
        scrollToBottom();
    }

    function addTypingIndicator() {
        const id = 'typing-' + Date.now();
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message ai';
        messageDiv.id = id;
        
        const avatarDiv = document.createElement('div');
        avatarDiv.className = 'avatar';
        avatarDiv.innerHTML = '<i class="ph ph-sparkle"></i>';
        
        const contentContainer = document.createElement('div');
        contentContainer.className = 'message-body';

        const contentDiv = document.createElement('div');
        contentDiv.className = 'content';
        contentDiv.innerHTML = `
            <div class="typing-indicator">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        `;
        
        contentContainer.appendChild(contentDiv);
        messageDiv.appendChild(avatarDiv);
        messageDiv.appendChild(contentContainer);
        
        chatContainer.appendChild(messageDiv);
        scrollToBottom();
        
        return id;
    }

    function removeMessage(id) {
        const el = document.getElementById(id);
        if (el) {
            el.remove();
        }
    }

    function scrollToBottom() {
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }
});
