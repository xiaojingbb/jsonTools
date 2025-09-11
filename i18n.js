// 国际化系统
class I18nManager {
    constructor() {
        this.currentLanguage = this.detectLanguage();
        this.translations = {};
        this.loadTranslations();
    }

    // 检测浏览器语言
    detectLanguage() {
        const browserLang = navigator.language || navigator.userLanguage;
        console.log('Browser language detected:', browserLang);
        
        // 检查本地存储中是否有用户选择的语言
        const savedLang = localStorage.getItem('jsontools-language');
        if (savedLang) {
            console.log('Using saved language:', savedLang);
            return savedLang;
        }
        
        // 根据浏览器语言判断
        if (browserLang.startsWith('zh')) {
            return 'zh';
        } else {
            return 'en';
        }
    }

    // 加载翻译文件
    loadTranslations() {
        this.translations = {
            zh: {
                // 页面标题和头部
                'page.title': 'JSON 格式化工具 - 专业版',
                'header.title': 'JSON 格式化工具',
                'header.subtitle': '专业的JSON处理、验证和格式化工具',
                
                // 工具栏
                'toolbar.indent': '缩进设置:',
                'toolbar.indent.2spaces': '2 个空格',
                'toolbar.indent.4spaces': '4 个空格',
                'toolbar.indent.6spaces': '6 个空格',
                'toolbar.indent.8spaces': '8 个空格',
                'toolbar.indent.tab': 'Tab 缩进',
                
                // 选择按钮
                'select.button': '选择',
                'select.sample': '选择示例 JSON',
                'select.file': '选择本地文件',
                
                // 功能按钮
                'btn.format': '格式化',
                'btn.compress': '压缩',
                'btn.validate': '验证',
                'btn.repair': '修复',
                'btn.sort': '排序',
                'btn.escape': '转义',
                'btn.unescape': '反转义',
                'btn.copy': '复制',
                'btn.download': '下载',
                'btn.clear': '清空',
                
                // 按钮提示
                'tooltip.format': '格式化JSON (Ctrl+Enter)',
                'tooltip.compress': '压缩JSON',
                'tooltip.validate': '验证JSON',
                'tooltip.repair': '修复JSON错误',
                'tooltip.sort': '按键名排序',
                'tooltip.escape': '转义JSON字符串',
                'tooltip.unescape': '反转义JSON字符串',
                'tooltip.copy': '复制结果 (Ctrl+Shift+C)',
                'tooltip.download': '下载JSON文件',
                'tooltip.clear': '清空内容 (Esc键 或 Ctrl+Delete 或 双击)',
                'tooltip.paste': '粘贴',
                'tooltip.selectall': '全选',
                'tooltip.copyoutput': '复制结果',
                'tooltip.selectalloutput': '全选结果',
                
                // 编辑区域
                'input.title': '输入 JSON',
                'output.title': '格式化结果',
                'input.placeholder': '请输入或粘贴 JSON 数据...\n\n支持功能：\n• 自动验证JSON格式\n• 语法错误提示\n• 拖拽文件上传\n• 快捷键操作',
                
                // 状态信息
                'status.ready': '就绪',
                'status.success.format': '格式化成功',
                'status.success.compress': '压缩成功',
                'status.success.validate': 'JSON 格式正确',
                'status.success.repair': '修复成功',
                'status.success.sort': '键排序成功',
                'status.success.escape': '转义成功',
                'status.success.unescape': '反转义成功',
                'status.success.copy': '已复制到剪贴板',
                'status.success.download': '文件下载成功',
                'status.success.clear': '已清空所有内容',
                'status.success.paste': '粘贴成功',
                'status.success.select': '已全选输入内容',
                'status.success.selectoutput': '已全选输出内容',
                'status.success.copyoutput': '已复制输出内容',
                
                'status.error.empty': '请输入 JSON 数据',
                'status.error.format': 'JSON 格式错误',
                'status.error.syntax': '语法错误',
                'status.error.repair': '自动修复失败',
                'status.error.escape': '反转义失败',
                'status.error.unescape': '转换失败',
                'status.error.copy': '复制失败',
                'status.error.paste': '无法访问剪贴板，请手动粘贴',
                
                'status.warning.nocopy': '没有内容可复制',
                'status.warning.nodownload': '没有内容可下载',
                'status.warning.emptyclipboard': '剪贴板内容为空',
                'status.warning.nooutput': '没有输出内容可复制',
                
                'status.info.empty': '请输入 JSON 数据',
                'status.info.help': '显示帮助信息',
                'status.info.emptystring': '请输入转义的 JSON 字符串',
                
                // 统计信息
                'stats.chars': '字符',
                'stats.lines': '行数',
                'stats.size': '大小',
                'stats.depth': '深度',
                'stats.keys': '键数',
                
                // 工具按钮
                'tools.xml': '转XML',
                'tools.csv': '转CSV',
                'tools.yaml': '转YAML',
                'tools.help': '帮助',
                
                // 帮助内容
                'help.title': '使用帮助',
                'help.close': '关闭',
                'help.shortcuts': '快捷键',
                'help.features': '功能说明',
                'help.formats': '支持的文件格式',
                
                'help.shortcut.format': '格式化JSON',
                'help.shortcut.compress': '压缩JSON',
                'help.shortcut.copy': '复制结果',
                'help.shortcut.selectall': '全选内容',
                'help.shortcut.help': '显示帮助',
                
                'help.feature.format': '美化JSON结构，增加缩进和换行',
                'help.feature.compress': '移除多余空格，最小化JSON体积',
                'help.feature.validate': '检查JSON语法是否正确',
                'help.feature.repair': '自动修复常见JSON错误',
                'help.feature.sort': '按键名字母顺序排列',
                'help.feature.escape': '处理JSON字符串转义',
                
                'help.format.json': 'JSON文件',
                'help.format.txt': '文本文件',
                
                // 验证结果
                'validate.correct': 'JSON 格式正确',
                'validate.error': 'JSON 格式错误',
                'validate.type': '类型',
                'validate.keys': '键数量',
                'validate.depth': '嵌套深度',
                'validate.size': '文件大小',
                'validate.errormsg': '错误信息',
                
                // 修复功能
                'repair.correct': 'JSON格式正确，无需修复',
                'repair.success': '修复成功',
                'repair.failed': 'JSON修复失败',
                'repair.attempts': '已尝试的修复类型',
                'repair.suggestions': '修复建议',
                'repair.manual': '尝试手动修复模式',
                'repair.position': '错误位置',
                
                'repair.fix.invalidchars': '移除无效字符',
                'repair.fix.trailingcommas': '移除尾随逗号',
                'repair.fix.quotes': '单引号转双引号',
                'repair.fix.keys': '修复键名引号',
                'repair.fix.undefined': 'undefined转null',
                'repair.fix.equals': '等号转冒号',
                'repair.fix.semicolons': '分号转逗号',
                'repair.fix.multiplecommas': '移除多余逗号',
                'repair.fix.braces': '补充缺失的大括号',
                'repair.fix.brackets': '补充缺失的方括号',
                'repair.fix.stringquotes': '修复字符串引号',
                
                'repair.suggest.brackets': '检查是否有未闭合的括号',
                'repair.suggest.quotes': '确保所有字符串都用双引号包围',
                'repair.suggest.commas': '移除多余的逗号，特别是最后一个元素后的逗号',
                'repair.suggest.keys': '确保对象的键名用双引号包围',
                'repair.suggest.chars': '检查并移除无效字符或特殊符号',
                'repair.suggest.values': '确保数值格式正确，布尔值为 true/false',
                
                // 示例JSON
                'sample.name': 'JSON格式化工具专业版',
                'sample.version': '2.0.0',
                'sample.description': '功能强大的JSON处理工具',
                'sample.features': [
                    '格式化与美化',
                    '压缩与验证',
                    '错误修复',
                    '键名排序',
                    '字符串转义',
                    '格式转换'
                ],
                'sample.config.indent': 4,
                'sample.config.sortKeys': false,
                'sample.config.validateOnType': true,
                'sample.config.autoFormat': false,
                'sample.conversions.supported': ['XML', 'CSV', 'YAML'],
                'sample.conversions.export': ['JSON', 'TXT'],
                'sample.shortcuts.format': 'Ctrl+Enter',
                'sample.shortcuts.compress': 'Ctrl+Shift+C',
                'sample.shortcuts.copy': 'Ctrl+Shift+V',
                'sample.shortcuts.help': 'F1',
                'sample.metadata.created': '2025-01-09',
                'sample.metadata.author': 'CodeBuddy',
                'sample.metadata.license': 'MIT',
                
                // 页脚
                'footer.copyright': 'JSON格式化工具',
                
                // 语言切换
                'language.switch': '切换语言',
                'language.chinese': '中文',
                'language.english': 'English'
            },
            
            en: {
                // Page title and header
                'page.title': 'JSON Formatter Tool - Professional',
                'header.title': 'JSON Formatter Tool',
                'header.subtitle': 'Professional JSON processing, validation and formatting tool',
                
                // Toolbar
                'toolbar.indent': 'Indent Settings:',
                'toolbar.indent.2spaces': '2 Spaces',
                'toolbar.indent.4spaces': '4 Spaces',
                'toolbar.indent.6spaces': '6 Spaces',
                'toolbar.indent.8spaces': '8 Spaces',
                'toolbar.indent.tab': 'Tab Indent',
                
                // Select buttons
                'select.button': 'Select',
                'select.sample': 'Select Sample JSON',
                'select.file': 'Select Local File',
                
                // Function buttons
                'btn.format': 'Format',
                'btn.compress': 'Compress',
                'btn.validate': 'Validate',
                'btn.repair': 'Repair',
                'btn.sort': 'Sort',
                'btn.escape': 'Escape',
                'btn.unescape': 'Unescape',
                'btn.copy': 'Copy',
                'btn.download': 'Download',
                'btn.clear': 'Clear',
                
                // Button tooltips
                'tooltip.format': 'Format JSON (Ctrl+Enter)',
                'tooltip.compress': 'Compress JSON',
                'tooltip.validate': 'Validate JSON',
                'tooltip.repair': 'Repair JSON errors',
                'tooltip.sort': 'Sort by key name',
                'tooltip.escape': 'Escape JSON string',
                'tooltip.unescape': 'Unescape JSON string',
                'tooltip.copy': 'Copy result (Ctrl+Shift+C)',
                'tooltip.download': 'Download JSON file',
                'tooltip.clear': 'Clear content (Esc or Ctrl+Delete or double click)',
                'tooltip.paste': 'Paste',
                'tooltip.selectall': 'Select All',
                'tooltip.copyoutput': 'Copy Result',
                'tooltip.selectalloutput': 'Select All Result',
                
                // Editor areas
                'input.title': 'Input JSON',
                'output.title': 'Formatted Result',
                'input.placeholder': 'Please input or paste JSON data...\n\nSupported features:\n• Auto JSON format validation\n• Syntax error hints\n• Drag & drop file upload\n• Keyboard shortcuts',
                
                // Status messages
                'status.ready': 'Ready',
                'status.success.format': 'Format successful',
                'status.success.compress': 'Compress successful',
                'status.success.validate': 'JSON format is correct',
                'status.success.repair': 'Repair successful',
                'status.success.sort': 'Key sort successful',
                'status.success.escape': 'Escape successful',
                'status.success.unescape': 'Unescape successful',
                'status.success.copy': 'Copied to clipboard',
                'status.success.download': 'File download successful',
                'status.success.clear': 'All content cleared',
                'status.success.paste': 'Paste successful',
                'status.success.select': 'Input content selected',
                'status.success.selectoutput': 'Output content selected',
                'status.success.copyoutput': 'Output content copied',
                
                'status.error.empty': 'Please input JSON data',
                'status.error.format': 'JSON format error',
                'status.error.syntax': 'Syntax error',
                'status.error.repair': 'Auto repair failed',
                'status.error.escape': 'Unescape failed',
                'status.error.unescape': 'Conversion failed',
                'status.error.copy': 'Copy failed',
                'status.error.paste': 'Cannot access clipboard, please paste manually',
                
                'status.warning.nocopy': 'No content to copy',
                'status.warning.nodownload': 'No content to download',
                'status.warning.emptyclipboard': 'Clipboard content is empty',
                'status.warning.nooutput': 'No output content to copy',
                
                'status.info.empty': 'Please input JSON data',
                'status.info.help': 'Showing help information',
                'status.info.emptystring': 'Please input escaped JSON string',
                
                // Statistics
                'stats.chars': 'Characters',
                'stats.lines': 'Lines',
                'stats.size': 'Size',
                'stats.depth': 'Depth',
                'stats.keys': 'Keys',
                
                // Tool buttons
                'tools.xml': 'To XML',
                'tools.csv': 'To CSV',
                'tools.yaml': 'To YAML',
                'tools.help': 'Help',
                
                // Help content
                'help.title': 'User Guide',
                'help.close': 'Close',
                'help.shortcuts': 'Keyboard Shortcuts',
                'help.features': 'Feature Description',
                'help.formats': 'Supported File Formats',
                
                'help.shortcut.format': 'Format JSON',
                'help.shortcut.compress': 'Compress JSON',
                'help.shortcut.copy': 'Copy result',
                'help.shortcut.selectall': 'Select all content',
                'help.shortcut.help': 'Show help',
                
                'help.feature.format': 'Beautify JSON structure with indentation and line breaks',
                'help.feature.compress': 'Remove extra spaces to minimize JSON size',
                'help.feature.validate': 'Check if JSON syntax is correct',
                'help.feature.repair': 'Automatically fix common JSON errors',
                'help.feature.sort': 'Sort by key names alphabetically',
                'help.feature.escape': 'Handle JSON string escaping',
                
                'help.format.json': 'JSON files',
                'help.format.txt': 'Text files',
                
                // Validation results
                'validate.correct': 'JSON format is correct',
                'validate.error': 'JSON format error',
                'validate.type': 'Type',
                'validate.keys': 'Key count',
                'validate.depth': 'Nesting depth',
                'validate.size': 'File size',
                'validate.errormsg': 'Error message',
                
                // Repair functionality
                'repair.correct': 'JSON format is correct, no repair needed',
                'repair.success': 'Repair successful',
                'repair.failed': 'JSON repair failed',
                'repair.attempts': 'Attempted repair types',
                'repair.suggestions': 'Repair suggestions',
                'repair.manual': 'Try manual repair mode',
                'repair.position': 'Error position',
                
                'repair.fix.invalidchars': 'Remove invalid characters',
                'repair.fix.trailingcommas': 'Remove trailing commas',
                'repair.fix.quotes': 'Convert single quotes to double quotes',
                'repair.fix.keys': 'Fix key name quotes',
                'repair.fix.undefined': 'Convert undefined to null',
                'repair.fix.equals': 'Convert equals to colon',
                'repair.fix.semicolons': 'Convert semicolons to commas',
                'repair.fix.multiplecommas': 'Remove multiple commas',
                'repair.fix.braces': 'Add missing braces',
                'repair.fix.brackets': 'Add missing brackets',
                'repair.fix.stringquotes': 'Fix string quotes',
                
                'repair.suggest.brackets': 'Check for unclosed brackets { } [ ]',
                'repair.suggest.quotes': 'Ensure all strings are wrapped in double quotes "text"',
                'repair.suggest.commas': 'Remove extra commas, especially after the last element',
                'repair.suggest.keys': 'Ensure object keys are wrapped in double quotes {"key": "value"}',
                'repair.suggest.chars': 'Check and remove invalid characters or special symbols',
                'repair.suggest.values': 'Ensure numeric formats are correct, boolean values are true/false',
                
                // Sample JSON
                'sample.name': 'JSON Formatter Tool Professional',
                'sample.version': '2.0.0',
                'sample.description': 'Powerful JSON processing tool',
                'sample.features': [
                    'Format & Beautify',
                    'Compress & Validate',
                    'Error Repair',
                    'Key Sorting',
                    'String Escaping',
                    'Format Conversion'
                ],
                'sample.config.indent': 4,
                'sample.config.sortKeys': false,
                'sample.config.validateOnType': true,
                'sample.config.autoFormat': false,
                'sample.conversions.supported': ['XML', 'CSV', 'YAML'],
                'sample.conversions.export': ['JSON', 'TXT'],
                'sample.shortcuts.format': 'Ctrl+Enter',
                'sample.shortcuts.compress': 'Ctrl+Shift+C',
                'sample.shortcuts.copy': 'Ctrl+Shift+V',
                'sample.shortcuts.help': 'F1',
                'sample.metadata.created': '2025-01-09',
                'sample.metadata.author': 'CodeBuddy',
                'sample.metadata.license': 'MIT',
                
                // Footer
                'footer.copyright': 'JSON Formatter Tool',
                
                // Language switching
                'language.switch': 'Switch Language',
                'language.chinese': '中文',
                'language.english': 'English'
            }
        };
    }

    // 获取翻译文本
    t(key, fallback = key) {
        const translation = this.translations[this.currentLanguage]?.[key];
        return translation || fallback;
    }

    // 切换语言
    switchLanguage(lang) {
        if (this.translations[lang]) {
            this.currentLanguage = lang;
            localStorage.setItem('jsontools-language', lang);
            this.updateUI();
        }
    }

    // 获取当前语言
    getCurrentLanguage() {
        return this.currentLanguage;
    }

    // 更新UI
    updateUI() {
        // 更新页面标题
        document.title = this.t('page.title');
        
        // 更新HTML lang属性
        document.documentElement.lang = this.currentLanguage === 'zh' ? 'zh-CN' : 'en';
        
        // 更新所有带有 data-i18n 属性的元素
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            const text = this.t(key);
            
            if (element.tagName === 'INPUT' && (element.type === 'text' || element.type === 'textarea')) {
                element.placeholder = text;
            } else if (element.hasAttribute('title')) {
                element.title = text;
            } else {
                element.textContent = text;
            }
        });

        // 更新所有带有 data-i18n-html 属性的元素 (支持HTML内容)
        document.querySelectorAll('[data-i18n-html]').forEach(element => {
            const key = element.getAttribute('data-i18n-html');
            element.innerHTML = this.t(key);
        });

        // 更新所有带有 data-i18n-title 属性的元素标题
        document.querySelectorAll('[data-i18n-title]').forEach(element => {
            const key = element.getAttribute('data-i18n-title');
            element.title = this.t(key);
        });

        // 更新所有带有 data-i18n-placeholder 属性的元素占位符
        document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
            const key = element.getAttribute('data-i18n-placeholder');
            element.placeholder = this.t(key);
        });

        // 触发语言切换事件
        document.dispatchEvent(new CustomEvent('languageChanged', { 
            detail: { language: this.currentLanguage } 
        }));
    }

    // 获取本地化的示例JSON
    getSampleJSON() {
        return {
            "name": this.t('sample.name'),
            "version": this.t('sample.version'),
            "description": this.t('sample.description'),
            "features": this.t('sample.features'),
            "config": {
                "indent": 4,
                "sortKeys": false,
                "validateOnType": true,
                "autoFormat": false
            },
            "conversions": {
                "supported": ["XML", "CSV", "YAML"],
                "export": ["JSON", "TXT"],
                "shortcuts": {
                    "format": this.t('sample.shortcuts.format'),
                    "compress": this.t('sample.shortcuts.compress'),
                    "copy": this.t('sample.shortcuts.copy'),
                    "help": this.t('sample.shortcuts.help')
                }
            },
            "metadata": {
                "created": this.t('sample.metadata.created'),
                "author": this.t('sample.metadata.author'),
                "license": this.t('sample.metadata.license')
            }
        };
    }
}

// 全局国际化实例
window.i18n = new I18nManager();
