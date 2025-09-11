class JSONFormatter {
    constructor() {
        this.initElements();
        this.bindEvents();
        this.appliedFixes = [];
        this.initI18n();
    }

    initElements() {
        // 输入输出元素
        this.inputJson = document.getElementById('inputJson');
        this.outputJson = document.getElementById('outputJson');
        
        // 功能按钮
        this.formatBtn = document.getElementById('formatBtn');
        this.compressBtn = document.getElementById('compressBtn');
        this.validateBtn = document.getElementById('validateBtn');
        this.repairBtn = document.getElementById('repairBtn');
        this.keyOrderBtn = document.getElementById('keyOrderBtn');
        this.escapeBtn = document.getElementById('escapeBtn');
        this.unescapeBtn = document.getElementById('unescapeBtn');
        
        // 工具按钮
        this.copyBtn = document.getElementById('copyBtn');
        this.downloadBtn = document.getElementById('downloadBtn');
        this.clearBtn = document.getElementById('clearBtn');
        this.pasteBtn = document.getElementById('pasteBtn');
        this.selectAllInputBtn = document.getElementById('selectAllInputBtn');
        this.copyOutputBtn = document.getElementById('copyOutputBtn');
        this.selectAllOutputBtn = document.getElementById('selectAllOutputBtn');
        
        // 选择功能
        this.selectBtn = document.getElementById('selectBtn');
        this.selectMenu = document.getElementById('selectMenu');
        this.selectSampleBtn = document.getElementById('selectSampleBtn');
        this.selectFileBtn = document.getElementById('selectFileBtn');
        this.fileInput = document.getElementById('fileInput');
        

        
        // 其他元素
        this.indentSelect = document.getElementById('indentSelect');
        this.statusIcon = document.getElementById('statusIcon');
        this.statusText = document.getElementById('statusText');
        this.charCount = document.getElementById('charCount');
        this.lineCount = document.getElementById('lineCount');
        this.sizeCount = document.getElementById('sizeInfo');
        
        // 国际化相关元素
        this.languageBtn = document.getElementById('languageBtn');
        this.languageMenu = document.getElementById('languageMenu');
        this.currentLangText = document.getElementById('currentLangText');
    }

    initI18n() {
        // 绑定语言切换事件
        if (this.languageBtn) {
            this.languageBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.toggleLanguageMenu();
            });
        }

        // 绑定语言选项事件
        document.querySelectorAll('.language-option').forEach(option => {
            option.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const lang = option.getAttribute('data-lang');
                this.switchLanguage(lang);
            });
        });

        // 点击外部关闭语言菜单
        document.addEventListener('click', (e) => {
            if (this.languageMenu && !this.languageBtn.contains(e.target) && !this.languageMenu.contains(e.target)) {
                this.languageMenu.classList.remove('show');
            }
        });

        // 监听语言变化事件
        document.addEventListener('languageChanged', (e) => {
            this.onLanguageChanged(e.detail.language);
        });

        // 初始化语言显示
        this.updateLanguageDisplay();
    }

    toggleLanguageMenu() {
        if (this.languageMenu) {
            this.languageMenu.classList.toggle('show');
        }
    }

    switchLanguage(lang) {
        if (window.i18n) {
            window.i18n.switchLanguage(lang);
            this.languageMenu.classList.remove('show');
        }
    }

    onLanguageChanged(language) {
        this.updateLanguageDisplay();
        // 重新设置状态文本
        if (this.statusText && this.statusText.textContent === '就绪') {
            this.setStatus(window.i18n.t('status.ready'), 'info');
        }
    }

    updateLanguageDisplay() {
        if (window.i18n && this.currentLangText) {
            const currentLang = window.i18n.getCurrentLanguage();
            this.currentLangText.textContent = currentLang === 'zh' ? '中文' : 'English';
            
            // 更新语言选项的激活状态
            document.querySelectorAll('.language-option').forEach(option => {
                const lang = option.getAttribute('data-lang');
                option.classList.toggle('active', lang === currentLang);
            });
        }
    }

    bindEvents() {
        // 缩进设置变更事件
        this.indentSelect.addEventListener('change', () => {
            // 如果输出区域有内容，重新格式化
            if (this.outputJson.textContent && this.outputJson.textContent.trim()) {
                this.formatJSON();
            }
        });
        
        // 主要功能按钮
        this.formatBtn.addEventListener('click', () => this.formatJSON());
        this.compressBtn.addEventListener('click', () => this.compressJSON());
        this.validateBtn.addEventListener('click', () => this.validateJSON());
        this.repairBtn.addEventListener('click', () => this.repairJSON());
        this.keyOrderBtn.addEventListener('click', () => this.sortKeys());
        this.escapeBtn.addEventListener('click', () => this.escapeJSON());
        this.unescapeBtn.addEventListener('click', () => this.unescapeJSON());
        
        // 工具按钮
        this.copyBtn.addEventListener('click', () => this.copyToClipboard());
        this.downloadBtn.addEventListener('click', () => this.downloadJSON());
        this.clearBtn.addEventListener('click', (e) => {
            e.preventDefault();
            this.clearAll();
        });
        this.pasteBtn.addEventListener('click', () => this.pasteFromClipboard());
        this.selectAllInputBtn.addEventListener('click', () => this.selectAllInput());
        this.copyOutputBtn.addEventListener('click', () => this.copyOutput());
        this.selectAllOutputBtn.addEventListener('click', () => this.selectAllOutput());

        // 双击清空作为备选方案
        this.clearBtn.addEventListener('dblclick', () => {
            this.forceClear();
        });
        
        // 选择功能
        this.selectBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.toggleSelectMenu();
        });
        this.selectSampleBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.loadSample();
        });
        this.selectFileBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.fileInput.click();
        });
        this.fileInput.addEventListener('change', (e) => this.handleFileUpload(e));
        
        // 输入框事件
        this.inputJson.addEventListener('input', () => {
            this.updateStats();
            
            // 延迟格式化，避免频繁触发
            clearTimeout(this.formatTimeout);
            this.formatTimeout = setTimeout(() => {
                const input = this.inputJson.value.trim();
                if (input) {
                    try {
                        // 尝试解析JSON，如果成功则格式化
                        JSON.parse(input);
                        this.formatJSON();
                    } catch (error) {
                        // 如果JSON无效，显示验证结果
                        this.autoValidate();
                    }
                } else {
                    // 如果输入为空，清空输出
                    this.outputJson.innerHTML = '';
                }
            }, 500); // 500ms延迟
        });
        
        // 拖拽上传
        this.inputJson.addEventListener('dragover', (e) => {
            e.preventDefault();
            this.inputJson.classList.add('drag-over');
        });
        
        this.inputJson.addEventListener('dragleave', () => {
            this.inputJson.classList.remove('drag-over');
        });
        
        this.inputJson.addEventListener('drop', (e) => {
            e.preventDefault();
            this.inputJson.classList.remove('drag-over');
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                this.readFile(files[0]);
            }
        });
        
        // 点击外部关闭下拉菜单
        document.addEventListener('click', (e) => {
            if (!this.selectBtn.contains(e.target) && !this.selectMenu.contains(e.target)) {
                this.selectMenu.classList.remove('show');
            }
        });
        
        // 键盘快捷键
        document.addEventListener('keydown', (event) => this.handleKeyboard(event));
    }

    handleKeyboard(event) {
        // Ctrl+Enter 格式化
        if (event.ctrlKey && event.key === 'Enter') {
            event.preventDefault();
            this.formatJSON();
        }
        
        // Ctrl+Shift+C 压缩
        if (event.ctrlKey && event.shiftKey && event.key === 'C') {
            event.preventDefault();
            this.compressJSON();
        }
        
        // Ctrl+Shift+V 复制结果
        if (event.ctrlKey && event.shiftKey && event.key === 'V') {
            event.preventDefault();
            this.copyOutput();
        }
        
        // F1 显示帮助
        if (event.key === 'F1') {
            event.preventDefault();
            this.showHelp();
        }
        
        // Ctrl+Delete 清空内容
        if (event.ctrlKey && event.key === 'Delete') {
            event.preventDefault();
            this.clearAll();
        }
        
        // Escape 清空内容
        if (event.key === 'Escape') {
            event.preventDefault();
            this.clearAll();
        }
    }

    formatJSON() {
        const input = this.inputJson.value.trim();
        if (!input) {
            this.setStatus(window.i18n.t('status.error.empty'), 'info');
            return;
        }

        try {
            const parsed = JSON.parse(input);
            const indent = this.getIndent();
            const formatted = JSON.stringify(parsed, null, indent);
            
            this.outputJson.innerHTML = this.highlightJSON(formatted);
            this.setStatus(window.i18n.t('status.success.format'), 'success');
            this.updateStats();
        } catch (error) {
            this.outputJson.innerHTML = '<div class="error"><i class="fas fa-exclamation-triangle"></i> ' + window.i18n.t('status.error.format') + ': ' + error.message + '</div>';
            this.setStatus(window.i18n.t('status.error.syntax') + ': ' + error.message, 'error');
        }
    }

    compressJSON() {
        const input = this.inputJson.value.trim();
        if (!input) {
            this.setStatus(window.i18n.t('status.error.empty'), 'info');
            return;
        }

        try {
            const parsed = JSON.parse(input);
            const compressed = JSON.stringify(parsed);
            
            this.outputJson.innerHTML = this.highlightJSON(compressed);
            this.setStatus(window.i18n.t('status.success.compress'), 'success');
            this.updateStats();
        } catch (error) {
            this.outputJson.innerHTML = '<div class="error"><i class="fas fa-exclamation-triangle"></i> ' + window.i18n.t('status.error.format') + ': ' + error.message + '</div>';
            this.setStatus(window.i18n.t('status.error.format'), 'error');
        }
    }

    validateJSON(showStatus = true) {
        const input = this.inputJson.value.trim();
        if (!input) {
            if (showStatus) this.setStatus(window.i18n.t('status.error.empty'), 'info');
            return false;
        }

        try {
            const parsed = JSON.parse(input);
            const stats = this.getJSONStats(parsed);
            
            this.outputJson.innerHTML = '<div class="success">' +
                '<div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1rem;">' +
                    '<i class="fas fa-check-circle" style="color: var(--success-color); font-size: 1.2rem;"></i>' +
                    '<span style="font-weight: 500;">' + window.i18n.t('validate.correct') + '</span>' +
                '</div>' +
                '<div style="margin-top: 1rem; font-family: monospace;">' +
                    '<div>' + window.i18n.t('validate.type') + ': ' + stats.type + '</div>' +
                    '<div>' + window.i18n.t('validate.keys') + ': ' + stats.keys + '</div>' +
                    '<div>' + window.i18n.t('validate.depth') + ': ' + stats.depth + '</div>' +
                    '<div>' + window.i18n.t('validate.size') + ': ' + this.formatBytes(stats.size) + '</div>' +
                '</div>' +
            '</div>';
            
            if (showStatus) this.setStatus(window.i18n.t('status.success.validate'), 'success');
            return true;
        } catch (error) {
            this.outputJson.innerHTML = '<div class="error">' +
                '<div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1rem;">' +
                    '<i class="fas fa-exclamation-triangle" style="color: var(--error-color); font-size: 1.2rem;"></i>' +
                    '<span style="font-weight: 500;">' + window.i18n.t('validate.error') + '</span>' +
                '</div>' +
                '<div style="margin-top: 1rem;">' +
                    window.i18n.t('validate.errormsg') + ': ' + error.message +
                '</div>' +
            '</div>';
            if (showStatus) this.setStatus(window.i18n.t('status.error.format'), 'error');
            return false;
        }
    }

    autoValidate() {
        this.validateJSON(false);
    }

    repairJSON() {
        let input = this.inputJson.value.trim();
        if (!input) {
            this.setStatus(window.i18n.t('status.error.empty'), 'info');
            return;
        }

        // 首先尝试解析原始JSON
        try {
            JSON.parse(input);
            this.setStatus(window.i18n.t('repair.correct'), 'success');
            return;
        } catch (originalError) {
            console.log('原始JSON错误:', originalError.message);
        }

        let attempts = 0;
        let lastError = null;
        let currentInput = input;

        // 多轮修复尝试
        while (attempts < 3) {
            attempts++;
            console.log('第' + attempts + '轮修复尝试...');
            
            try {
                // 应用修复
                currentInput = this.fixCommonJSONErrors(currentInput);
                
                // 尝试解析
                const parsed = JSON.parse(currentInput);
                const indent = this.getIndent();
                const formatted = JSON.stringify(parsed, null, indent);
                
                this.inputJson.value = formatted;
                this.outputJson.innerHTML = this.highlightJSON(formatted);
                this.setStatus(window.i18n.t('repair.success') + ' (' + window.i18n.t('repair.attempts') + ' ' + attempts + ')', 'success');
                this.updateStats();
                return;
                
            } catch (error) {
                lastError = error;
                console.log('第' + attempts + '轮修复失败:', error.message);
                
                // 如果是第一轮失败，尝试更激进的修复
                if (attempts === 1) {
                    currentInput = this.attemptAdvancedRepair(currentInput);
                }
            }
        }

        // 所有修复尝试都失败了
        this.showRepairFailure(lastError, input);
    }

    attemptAdvancedRepair(input) {
        console.log('尝试高级修复...');
        let fixed = input;
        
        // 1. 尝试提取JSON片段
        const jsonStart = Math.max(fixed.indexOf('{'), fixed.indexOf('['));
        const jsonEndBrace = fixed.lastIndexOf('}');
        const jsonEndBracket = fixed.lastIndexOf(']');
        const jsonEnd = Math.max(jsonEndBrace, jsonEndBracket);
        
        if (jsonStart >= 0 && jsonEnd > jsonStart) {
            fixed = fixed.substring(jsonStart, jsonEnd + 1);
            console.log('提取了JSON片段');
        }
        
        // 2. 移除明显的非JSON字符
        fixed = fixed.replace(/[^{}\[\]"':,\s\w.\-]/g, '');
        
        // 3. 尝试修复常见的结构问题
        // 修复缺失的逗号
        fixed = fixed.replace(/}(\s*")/g, '},$1');
        fixed = fixed.replace(/](\s*")/g, '],$1');
        fixed = fixed.replace(/"(\s*")/g, '",$1');
        
        // 修复多余的逗号
        fixed = fixed.replace(/,(\s*[}\]])/g, '$1');
        
        return fixed;
    }

    showRepairFailure(error, originalInput) {
        const errorMessage = error ? error.message : '未知错误';
        const appliedFixesList = this.appliedFixes && this.appliedFixes.length > 0 
            ? this.appliedFixes.map(fix => '<li class="applied-fix">✓ ' + fix + '</li>').join('')
            : '<li class="no-fixes">未应用任何修复</li>';
        
        this.outputJson.innerHTML = 
            '<div class="error-message">' +
                '<h4><i class="fas fa-exclamation-triangle"></i> JSON修复失败</h4>' +
                '<p><strong>错误信息:</strong> ' + errorMessage + '</p>' +
                
                '<div class="applied-fixes">' +
                    '<h5><i class="fas fa-wrench"></i> 已尝试的修复类型:</h5>' +
                    '<ul class="fix-list">' +
                        appliedFixesList +
                    '</ul>' +
                '</div>' +
                
                '<div class="repair-suggestions">' +
                    '<h5><i class="fas fa-lightbulb"></i> 修复建议:</h5>' +
                    '<ul>' +
                        '<li>检查是否有未闭合的括号 <code>{ } [ ]</code></li>' +
                        '<li>确保所有字符串都用双引号包围 <code>"text"</code></li>' +
                        '<li>移除多余的逗号，特别是最后一个元素后的逗号</li>' +
                        '<li>确保对象的键名用双引号包围 <code>{"key": "value"}</code></li>' +
                        '<li>检查并移除无效字符或特殊符号</li>' +
                        '<li>确保数值格式正确，布尔值为 <code>true/false</code></li>' +
                    '</ul>' +
                '</div>' +
                
                '<div class="repair-actions">' +
                    '<button onclick="jsonFormatter.tryManualFix()" class="btn btn-primary">' +
                        '<i class="fas fa-tools"></i> 尝试手动修复模式' +
                    '</button>' +
                '</div>' +
            '</div>';
        
        this.setStatus('自动修复失败 (已尝试' + (this.appliedFixes ? this.appliedFixes.length : 0) + '种修复)', 'error');
    }

    tryManualFix() {
        const input = this.inputJson.value;
        
        // 显示详细的错误分析
        try {
            JSON.parse(input);
        } catch (error) {
            const match = error.message.match(/position (\d+)/);
            if (match) {
                const position = parseInt(match[1]);
                const lines = input.substring(0, position).split('\n');
                const line = lines.length;
                const column = lines[lines.length - 1].length + 1;
                
                this.setStatus('错误位置: 第' + line + '行第' + column + '列', 'error');
                
                // 高亮错误位置
                const textarea = this.inputJson;
                textarea.focus();
                textarea.setSelectionRange(position, position + 1);
            }
        }
    }

    fixCommonJSONErrors(str) {
        console.log('开始修复JSON错误...');
        let fixed = str;
        let fixCount = 0;
        this.appliedFixes = []; // 记录应用的修复类型
        
        // 1. 移除常见的无效字符和控制字符
        const beforeInvalidChars = fixed.length;
        fixed = fixed.replace(/[^\x20-\x7E\u4e00-\u9fff\r\n\t]/g, '');
        if (fixed.length !== beforeInvalidChars) {
            fixCount++;
            this.appliedFixes.push('移除无效字符');
            console.log('移除了无效字符');
        }
        
        // 2. 移除尾随逗号
        const beforeTrailingCommas = fixed;
        fixed = fixed.replace(/,(\s*[}\]])/g, '$1');
        if (fixed !== beforeTrailingCommas) {
            fixCount++;
            this.appliedFixes.push('移除尾随逗号');
            console.log('移除了尾随逗号');
        }
        
        // 3. 修复单引号为双引号
        const beforeQuotes = fixed;
        fixed = fixed.replace(/'/g, '"');
        if (fixed !== beforeQuotes) {
            fixCount++;
            this.appliedFixes.push('单引号转双引号');
            console.log('修复了引号');
        }
        
        // 4. 修复未引用的键
        const beforeKeys = fixed;
        fixed = fixed.replace(/([{,]\s*)([a-zA-Z_$][a-zA-Z0-9_$]*)\s*:/g, '$1"$2":');
        if (fixed !== beforeKeys) {
            fixCount++;
            this.appliedFixes.push('修复键名引号');
            console.log('修复了键名');
        }
        
        // 5. 修复 undefined 为 null
        const beforeUndefined = fixed;
        fixed = fixed.replace(/:\s*undefined/g, ': null');
        if (fixed !== beforeUndefined) {
            fixCount++;
            this.appliedFixes.push('undefined转null');
            console.log('修复了undefined');
        }
        
        // 6. 修复等号为冒号
        const beforeEquals = fixed;
        fixed = fixed.replace(/(["\w])\s*=\s*/g, '$1: ');
        if (fixed !== beforeEquals) {
            fixCount++;
            this.appliedFixes.push('等号转冒号');
            console.log('修复了等号');
        }
        
        // 7. 修复分号为逗号
        const beforeSemicolons = fixed;
        fixed = fixed.replace(/;(\s*["\w{[])/g, ',$1');
        if (fixed !== beforeSemicolons) {
            fixCount++;
            this.appliedFixes.push('分号转逗号');
            console.log('修复了分号');
        }
        
        // 8. 修复多余的逗号
        const beforeMultipleCommas = fixed;
        fixed = fixed.replace(/,+/g, ',');
        if (fixed !== beforeMultipleCommas) {
            fixCount++;
            this.appliedFixes.push('移除多余逗号');
            console.log('修复了多余逗号');
        }
        
        // 9. 尝试修复括号匹配
        const openBraces = (fixed.match(/\{/g) || []).length;
        const closeBraces = (fixed.match(/\}/g) || []).length;
        const openBrackets = (fixed.match(/\[/g) || []).length;
        const closeBrackets = (fixed.match(/\]/g) || []).length;
        
        if (openBraces > closeBraces) {
            fixed += '}'.repeat(openBraces - closeBraces);
            fixCount++;
            this.appliedFixes.push('补充缺失的大括号}');
            console.log('补充了缺失的}');
        } else if (closeBraces > openBraces) {
            // 移除多余的}
            for (let i = 0; i < closeBraces - openBraces; i++) {
                fixed = fixed.replace(/\}([^}]*)$/, '$1');
            }
            fixCount++;
            this.appliedFixes.push('移除多余的大括号}');
            console.log('移除了多余的}');
        }
        
        if (openBrackets > closeBrackets) {
            fixed += ']'.repeat(openBrackets - closeBrackets);
            fixCount++;
            this.appliedFixes.push('补充缺失的方括号]');
            console.log('补充了缺失的]');
        } else if (closeBrackets > openBrackets) {
            // 移除多余的]
            for (let i = 0; i < closeBrackets - openBrackets; i++) {
                fixed = fixed.replace(/\]([^\]]*)$/, '$1');
            }
            fixCount++;
            this.appliedFixes.push('移除多余的方括号]');
            console.log('移除了多余的]');
        }
        
        // 10. 修复缺失引号的字符串值
        const beforeStringQuotes = fixed;
        fixed = fixed.replace(/:\s*([a-zA-Z_$][a-zA-Z0-9_$\s]*)\s*([,}])/g, (match, value, ending) => {
            const trimmedValue = value.trim();
            if (!['true', 'false', 'null'].includes(trimmedValue) && 
                !/^\d+(\.\d+)?$/.test(trimmedValue) && 
                !trimmedValue.startsWith('"')) {
                return ': "' + trimmedValue + '"' + ending;
            }
            return match;
        });
        if (fixed !== beforeStringQuotes) {
            fixCount++;
            this.appliedFixes.push('修复字符串引号');
            console.log('修复了字符串引号');
        }
        
        console.log('JSON修复完成，共进行了' + fixCount + '项修复');
        return fixed;
    }

    sortKeys() {
        const input = this.inputJson.value.trim();
        if (!input) {
            this.setStatus('请输入 JSON 数据', 'info');
            return;
        }

        try {
            const parsed = JSON.parse(input);
            const sorted = this.sortObjectKeys(parsed);
            const indent = this.getIndent();
            const formatted = JSON.stringify(sorted, null, indent);
            
            this.outputJson.innerHTML = this.highlightJSON(formatted);
            this.setStatus('键排序成功', 'success');
            this.updateStats();
        } catch (error) {
            this.outputJson.innerHTML = '<div class="error"><i class="fas fa-exclamation-triangle"></i> JSON 格式错误: ' + error.message + '</div>';
            this.setStatus('JSON 格式错误', 'error');
        }
    }

    sortObjectKeys(obj) {
        if (Array.isArray(obj)) {
            return obj.map(item => this.sortObjectKeys(item));
        } else if (obj !== null && typeof obj === 'object') {
            const sorted = {};
            Object.keys(obj).sort().forEach(key => {
                sorted[key] = this.sortObjectKeys(obj[key]);
            });
            return sorted;
        }
        return obj;
    }

    escapeJSON() {
        const input = this.inputJson.value.trim();
        if (!input) {
            this.setStatus('请输入 JSON 数据', 'info');
            return;
        }

        try {
            const escaped = JSON.stringify(input);
            this.outputJson.innerHTML = this.highlightJSON(escaped);
            this.setStatus('转义成功', 'success');
            this.updateStats();
        } catch (error) {
            this.outputJson.innerHTML = '<div class="error"><i class="fas fa-exclamation-triangle"></i> 反转义失败: ' + error.message + '</div>';
            this.setStatus('反转义失败', 'error');
        }
    }

    unescapeJSON() {
        const input = this.inputJson.value.trim();
        if (!input) {
            this.setStatus('请输入转义的 JSON 字符串', 'info');
            return;
        }

        try {
            const unescaped = JSON.parse(input);
            if (typeof unescaped === 'string') {
                this.outputJson.innerHTML = this.highlightJSON(unescaped);
                this.setStatus('反转义成功', 'success');
            } else {
                const formatted = JSON.stringify(unescaped, null, this.getIndent());
                this.outputJson.innerHTML = this.highlightJSON(formatted);
                this.setStatus('解析成功', 'success');
            }
            this.updateStats();
        } catch (error) {
            this.outputJson.innerHTML = '<div class="error"><i class="fas fa-exclamation-triangle"></i> 转换失败: ' + error.message + '</div>';
            this.setStatus('转换失败', 'error');
        }
    }

    getIndent() {
        const value = this.indentSelect.value;
        if (value === 'tab') {
            return '\t';
        }
        return parseInt(value);
    }

    highlightJSON(json) {
        return json
            .replace(/(\"(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\\"])*\"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g, (match) => {
                let cls = 'json-number';
                if (/^\"/.test(match)) {
                    if (/:$/.test(match)) {
                        cls = 'json-key';
                    } else {
                        cls = 'json-string';
                    }
                } else if (/true|false/.test(match)) {
                    cls = 'json-boolean';
                } else if (/null/.test(match)) {
                    cls = 'json-null';
                }
                return '<span class="' + cls + '">' + match + '</span>';
            })
            .replace(/([{}[\],])/g, '<span class="json-punctuation">$1</span>');
    }

    getJSONStats(obj) {
        const str = JSON.stringify(obj);
        return {
            type: Array.isArray(obj) ? 'Array' : typeof obj,
            keys: this.countKeys(obj),
            depth: this.getDepth(obj),
            size: new Blob([str]).size
        };
    }

    countKeys(obj, count = 0) {
        if (typeof obj === 'object' && obj !== null) {
            if (Array.isArray(obj)) {
                obj.forEach(item => count = this.countKeys(item, count));
            } else {
                count += Object.keys(obj).length;
                Object.values(obj).forEach(value => count = this.countKeys(value, count));
            }
        }
        return count;
    }

    getDepth(obj, depth = 0) {
        if (typeof obj === 'object' && obj !== null) {
            const depths = Object.values(obj).map(value => this.getDepth(value, depth + 1));
            return Math.max(depth, ...depths);
        }
        return depth;
    }

    formatBytes(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    updateStats() {
        const input = this.inputJson.value;
        const lines = input.split('\n').length;
        const chars = input.length;
        const bytes = new Blob([input]).size;

        if (this.charCount) {
            this.charCount.textContent = chars;
        }
        if (this.lineCount) {
            this.lineCount.textContent = lines;
        }
        if (this.sizeCount) {
            this.sizeCount.textContent = this.formatBytes(bytes);
        }
    }

    async copyToClipboard() {
        const text = this.outputJson.textContent || this.outputJson.innerText;
        if (!text || text.trim() === '') {
            this.setStatus(window.i18n.t('status.warning.nocopy'), 'warning');
            return;
        }

        try {
            await navigator.clipboard.writeText(text);
            this.setStatus(window.i18n.t('status.success.copy'), 'success');
            this.showCopySuccess();
        } catch (error) {
            console.log('Clipboard API failed, using fallback');
            this.fallbackCopy(text);
        }
    }

    fallbackCopy(text) {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        
        try {
            const successful = document.execCommand('copy');
            if (successful) {
                this.setStatus(window.i18n.t('status.success.copy'), 'success');
                this.showCopySuccess();
            } else {
                this.setStatus(window.i18n.t('status.error.copy'), 'error');
            }
        } catch (error) {
            this.setStatus(window.i18n.t('status.error.copy'), 'error');
        }
        document.body.removeChild(textArea);
    }

    showCopySuccess() {
        // 创建临时的成功提示
        const toast = document.createElement('div');
        toast.className = 'copy-toast';
        toast.innerHTML = '<i class="fas fa-check"></i> ' + window.i18n.t('status.success.copy');
        document.body.appendChild(toast);
        
        // 显示动画
        setTimeout(() => toast.classList.add('show'), 10);
        
        // 2秒后移除
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => document.body.removeChild(toast), 300);
        }, 2000);
    }

    async copyOutput() {
        const text = this.outputJson.textContent || this.outputJson.innerText;
        if (!text || text.trim() === '') {
            this.setStatus('没有输出内容可复制', 'warning');
            return;
        }

        try {
            await navigator.clipboard.writeText(text);
            this.setStatus('已复制输出内容', 'success');
            this.showCopySuccess();
        } catch (error) {
            console.log('Clipboard API failed, using fallback');
            this.fallbackCopy(text);
        }
    }

    downloadJSON() {
        const text = this.outputJson.textContent || this.outputJson.innerText;
        if (!text) {
            this.setStatus(window.i18n.t('status.warning.nodownload'), 'warning');
            return;
        }

        const blob = new Blob([text], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'formatted_' + new Date().getTime() + '.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        this.setStatus(window.i18n.t('status.success.download'), 'success');
    }

    clearAll() {
        console.log('clearAll method called');
        
        // 直接清空，不需要确认对话框
        try {
            this.inputJson.value = '';
            this.outputJson.innerHTML = '';
            this.setStatus(window.i18n.t('status.success.clear'), 'success');
            this.updateStats();
            console.log('Content cleared successfully');
        } catch (error) {
            console.error('Error clearing content:', error);
            this.setStatus(window.i18n.t('status.error.clear'), 'error');
        }
    }

    forceClear() {
        // 强制清空方法（双击触发）
        console.log('forceClear method called');
        
        const inputElement = document.getElementById('inputJson');
        const outputElement = document.getElementById('outputJson');
        
        if (inputElement) {
            inputElement.value = '';
        }
        if (outputElement) {
            outputElement.innerHTML = '';
        }
        
        this.setStatus('强制清空完成', 'success');
        this.updateStats();
    }

    async pasteFromClipboard() {
        try {
            const text = await navigator.clipboard.readText();
            if (text && text.trim()) {
                this.inputJson.value = text;
                this.updateStats();
                
                // 自动格式化而不是验证
                this.formatJSON();
            } else {
                this.setStatus('剪贴板内容为空', 'warning');
            }
        } catch (error) {
            this.setStatus('无法访问剪贴板，请手动粘贴', 'error');
        }
    }

    selectAllInput() {
        this.inputJson.select();
        this.setStatus('已全选输入内容', 'info');
    }

    selectAllOutput() {
        const range = document.createRange();
        range.selectNodeContents(this.outputJson);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        this.setStatus('已全选输出内容', 'info');
    }

    toggleSelectMenu() {
        this.selectMenu.classList.toggle('show');
    }

    loadSample() {
        const sampleJSON = window.i18n ? window.i18n.getSampleJSON() : {
            "name": "JSON格式化工具专业版",
            "version": "2.0.0",
            "description": "功能强大的JSON处理工具"
        };

        this.inputJson.value = JSON.stringify(sampleJSON, null, 2);
        this.updateStats();
        
        // 自动格式化而不是验证
        this.formatJSON();
        this.selectMenu.classList.remove('show');
    }

    handleFileUpload(event) {
        const file = event.target.files[0];
        if (file) {
            this.readFile(file);
        }
        this.selectMenu.classList.remove('show');
    }

    readFile(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            this.inputJson.value = e.target.result;
            this.updateStats();
            
            // 自动格式化而不是验证
            this.formatJSON();
            this.selectMenu.classList.remove('show');
        };
        reader.readAsText(file);
    }

    setStatus(message, type) {
        this.statusText.textContent = message;
        this.statusIcon.className = 'status-icon ' + type;
    }

    showHelp() {
        const helpContent = 
            '<div class="help-content">' +
                '<h3>JSON格式化工具 - 使用帮助</h3>' +
                '<div class="help-section">' +
                    '<h4>主要功能</h4>' +
                    '<ul>' +
                        '<li><strong>格式化</strong> - 美化JSON结构，提高可读性</li>' +
                        '<li><strong>压缩</strong> - 移除空格，减小文件体积</li>' +
                        '<li><strong>验证</strong> - 检查JSON语法是否正确</li>' +
                        '<li><strong>修复</strong> - 自动修复常见JSON错误</li>' +
                        '<li><strong>排序</strong> - 按字母顺序排列对象键</li>' +
                        '<li><strong>转义</strong> - 字符串转义和反转义</li>' +
                    '</ul>' +
                '</div>' +
                '<div class="help-section">' +
                    '<h4>快捷键</h4>' +
                    '<ul>' +
                        '<li><kbd>Ctrl + Enter</kbd> - 格式化JSON</li>' +
                        '<li><kbd>Ctrl + Shift + C</kbd> - 压缩JSON</li>' +
                        '<li><kbd>Ctrl + Shift + V</kbd> - 复制结果</li>' +
                        '<li><kbd>Esc</kbd> 或 <kbd>Ctrl + Delete</kbd> - 清空内容</li>' +
                        '<li><kbd>F1</kbd> - 显示帮助</li>' +
                    '</ul>' +
                '</div>' +
                '<div class="help-section">' +
                    '<h4>使用技巧</h4>' +
                    '<ul>' +
                        '<li>支持拖拽文件到输入区域</li>' +
                        '<li>可选择不同的缩进格式（2/4/6/8空格或Tab）</li>' +
                        '<li>实时显示字符数、行数和文件大小</li>' +
                        '<li>自动检测和修复常见JSON错误</li>' +
                    '</ul>' +
                '</div>' +
            '</div>';

        this.outputJson.innerHTML = helpContent;
        this.setStatus('显示帮助信息', 'info');
    }
}

// 初始化应用
let jsonFormatter;
window.addEventListener('DOMContentLoaded', () => {
    // 确保国际化系统已加载
    if (window.i18n) {
        window.i18n.updateUI();
    }
    
    jsonFormatter = new JSONFormatter();
});