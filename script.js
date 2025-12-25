// 习惯打卡小程序 - 三页式版本
class HabitTracker {
    constructor() {
        this.habits = this.loadHabits();
        this.records = this.loadRecords();
        this.user = this.loadUser();
        this.currentPage = 'daily-page';
        this.currentDate = new Date();
        this.currentMonth = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth(), 1);
        
        this.init();
    }

    // 初始化应用
    init() {
        this.updateDateDisplay();
        this.setupEventListeners();
        this.switchPage('daily-page');
        this.renderDailyHabits();
        this.renderCalendar();
        this.renderStats();
        this.renderProfile();
    }

    // 更新日期显示
    updateDateDisplay() {
        const dateElement = document.getElementById('currentDate');
        const today = new Date();
        const options = { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            weekday: 'long'
        };
        dateElement.textContent = today.toLocaleDateString('zh-CN', options);
    }

    // 设置事件监听器
    setupEventListeners() {
        // 底部导航切换
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const pageId = e.currentTarget.dataset.page;
                this.switchPage(pageId);
            });
        });

        // 添加习惯按钮
        document.getElementById('addHabitBtn').addEventListener('click', () => {
            this.showHabitModal();
        });

        // 管理习惯按钮
        document.getElementById('manageHabitsBtn').addEventListener('click', () => {
            this.showManageModal();
        });

        // 日历导航
        document.getElementById('prevMonth').addEventListener('click', () => {
            this.currentMonth.setMonth(this.currentMonth.getMonth() - 1);
            this.renderCalendar();
        });

        document.getElementById('nextMonth').addEventListener('click', () => {
            this.currentMonth.setMonth(this.currentMonth.getMonth() + 1);
            this.renderCalendar();
        });

        // 习惯模态框事件
        this.setupHabitModalEvents();
        this.setupManageModalEvents();
        this.setupDailyCheckModalEvents();

        // 登录相关事件
        this.setupLoginEvents();
    }

    // 页面切换
    switchPage(pageId) {
        // 隐藏所有页面
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });

        // 显示目标页面
        document.getElementById(pageId).classList.add('active');

        // 更新导航状态
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-page="${pageId}"]`).classList.add('active');

        this.currentPage = pageId;

        // 根据页面类型执行相应渲染
        switch(pageId) {
            case 'daily-page':
                this.renderDailyHabits();
                break;
            case 'stats-page':
                this.renderCalendar();
                this.renderStats();
                break;
            case 'community-page':
                this.renderCommunity();
                break;
            case 'profile-page':
                this.renderProfile();
                break;
        }
    }

    // 第一页：渲染日课列表
    renderDailyHabits() {
        const container = document.getElementById('dailyHabitsList');
        const today = this.formatDate(new Date());
        
        if (this.habits.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-seedling"></i>
                    <p>还没有添加任何习惯</p>
                    <p>点击"添加习惯"开始你的好习惯之旅</p>
                </div>
            `;
            return;
        }

        container.innerHTML = this.habits.map(habit => {
            const isCompleted = this.records[today] && this.records[today].includes(habit.id);
            const statusClass = isCompleted ? 'completed' : '';
            const statusText = isCompleted ? '已完成' : '未完成';
            
            return `
                <div class="habit-today-item" data-habit-id="${habit.id}">
                    <div class="habit-today-icon" style="background-color: ${habit.color}">
                        <i class="${habit.icon}"></i>
                    </div>
                    <div class="habit-today-content">
                        <div class="habit-today-name">${habit.name}</div>
                        <div class="habit-today-description">${habit.description || '每天坚持就是进步'}</div>
                    </div>
                    <div class="habit-today-status ${statusClass}">${statusText}</div>
                </div>
            `;
        }).join('');

        // 添加点击事件，显示打卡模态框
        container.querySelectorAll('.habit-today-item').forEach(item => {
            item.addEventListener('click', () => {
                const habitId = parseInt(item.dataset.habitId);
                this.showDailyCheckModal(habitId);
            });
        });
    }

    // 第二页：渲染日历
    renderCalendar() {
        const monthElement = document.getElementById('calendarMonth');
        const gridElement = document.getElementById('calendarGrid');
        
        // 更新月份显示
        const options = { year: 'numeric', month: 'long' };
        monthElement.textContent = this.currentMonth.toLocaleDateString('zh-CN', options);

        // 生成日历网格
        const year = this.currentMonth.getFullYear();
        const month = this.currentMonth.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const startDate = new Date(firstDay);
        startDate.setDate(startDate.getDate() - firstDay.getDay());

        const days = [];
        const today = new Date();
        const todayStr = this.formatDate(today);

        // 添加星期标题
        const weekdays = ['日', '一', '二', '三', '四', '五', '六'];
        const headerHtml = weekdays.map(day => 
            `<div class="calendar-day header">${day}</div>`
        ).join('');

        // 生成日期网格
        for (let i = 0; i < 42; i++) {
            const date = new Date(startDate);
            date.setDate(startDate.getDate() + i);
            const dateStr = this.formatDate(date);
            
            const isCurrentMonth = date.getMonth() === month;
            const isToday = dateStr === todayStr;
            const hasRecords = this.records[dateStr] && this.records[dateStr].length > 0;
            
            let classes = ['calendar-day'];
            if (!isCurrentMonth) classes.push('other-month');
            if (isToday) classes.push('today');
            if (hasRecords) classes.push('has-records');

            days.push(`
                <div class="${classes.join(' ')}" data-date="${dateStr}">
                    ${date.getDate()}
                </div>
            `);
        }

        gridElement.innerHTML = headerHtml + days.join('');

        // 添加点击事件
        gridElement.querySelectorAll('.calendar-day:not(.header)').forEach(day => {
            day.addEventListener('click', () => {
                const dateStr = day.dataset.date;
                this.showDailyCheckModal(null, dateStr);
            });
        });
    }

    // 第二页：渲染统计图表
    renderStats() {
        const stats = this.calculateStats();
        
        // 更新进度条
        document.getElementById('weeklyProgress').style.width = `${stats.weeklyRate}%`;
        document.getElementById('weeklyProgressText').textContent = `${stats.weeklyRate}%`;
        
        document.getElementById('monthlyProgress').style.width = `${stats.monthlyRate}%`;
        document.getElementById('monthlyProgressText').textContent = `${stats.monthlyRate}%`;
        
        document.getElementById('yearlyProgress').style.width = `${stats.yearlyRate}%`;
        document.getElementById('yearlyProgressText').textContent = `${stats.yearlyRate}%`;
    }

    // 第三页：渲染社区页面
    renderCommunity() {
        // 渲染登录状态
        this.renderLoginSection();

        // 社区功能已经在HTML中定义好，这里无需动态生成
        // 如果需要动态功能，可以在这里添加事件监听器
    }

    // 第四页：渲染个人资料
    renderProfile() {
        const stats = this.calculateStats();
        
        // 更新统计数据
        document.getElementById('totalDays').textContent = stats.totalDays;
        document.getElementById('bestStreak').textContent = stats.bestStreak;
        document.getElementById('currentStreak').textContent = stats.currentStreak;

        // 渲染登录状态
        this.renderLoginSection();

        // 渲染习惯成就
        const container = document.getElementById('achievementsList');
        container.innerHTML = this.habits.map(habit => {
            const habitStats = this.calculateHabitStats(habit.id);
            return `
                <div class="achievement-item">
                    <div class="achievement-icon" style="background-color: ${habit.color}">
                        <i class="${habit.icon}"></i>
                    </div>
                    <div class="achievement-content">
                        <div class="achievement-name">${habit.name}</div>
                        <div class="achievement-stats">
                            连续 ${habitStats.streak} 天 | 总计 ${habitStats.total} 天
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    // 渲染登录状态区域
    renderLoginSection() {
        const loginSection = document.querySelector('.login-section');
        const userInfoDiv = document.getElementById('userInfo');
        const loginBtn = document.getElementById('loginBtn');
        const logoutBtn = document.getElementById('logoutBtn');

        if (this.isLoggedIn()) {
            // 已登录状态
            userInfoDiv.style.display = 'flex';
            loginBtn.style.display = 'none';
            logoutBtn.style.display = 'inline-flex';
            
            document.getElementById('userName').textContent = this.user.nickname;
            document.getElementById('userAvatar').src = this.user.avatar;
        } else {
            // 未登录状态
            userInfoDiv.style.display = 'none';
            loginBtn.style.display = 'inline-flex';
            logoutBtn.style.display = 'none';
        }
    }

    // 显示习惯模态框
    showHabitModal(habitId = null) {
        const modal = document.getElementById('habitModal');
        const title = document.getElementById('habitModalTitle');
        const form = document.getElementById('habitForm');
        
        if (habitId) {
            // 编辑模式
            const habit = this.habits.find(h => h.id === habitId);
            title.textContent = '编辑习惯';
            document.getElementById('habitName').value = habit.name;
            document.getElementById('habitDescription').value = habit.description || '';
            document.getElementById('habitIcon').value = habit.icon;
            document.getElementById('habitColor').value = habit.color;
            
            // 选中相应的图标和颜色
            this.selectIcon(habit.icon);
            this.selectColor(habit.color);
        } else {
            // 添加模式
            title.textContent = '添加习惯';
            form.reset();
            this.clearIconSelection();
            this.clearColorSelection();
        }
        
        modal.classList.add('show');
    }

    // 显示管理模态框
    showManageModal() {
        const modal = document.getElementById('manageModal');
        const container = document.getElementById('habitsManagementList');
        
        container.innerHTML = this.habits.map(habit => `
            <div class="manage-habit-item">
                <div class="manage-habit-icon" style="background-color: ${habit.color}">
                    <i class="${habit.icon}"></i>
                </div>
                <div class="manage-habit-content">
                    <div class="manage-habit-name">${habit.name}</div>
                    <div class="manage-habit-description">${habit.description || '每天坚持就是进步'}</div>
                </div>
                <div class="manage-habit-actions">
                    <button class="btn btn-small btn-secondary" onclick="habitTracker.showHabitModal(${habit.id})">
                        <i class="fas fa-edit"></i> 编辑
                    </button>
                    <button class="btn btn-small btn-secondary" onclick="habitTracker.deleteHabit(${habit.id})">
                        <i class="fas fa-trash"></i> 删除
                    </button>
                </div>
            </div>
        `).join('');
        
        modal.classList.add('show');
    }

    // 显示每日打卡模态框
    showDailyCheckModal(habitId = null, dateStr = null) {
        const modal = document.getElementById('dailyCheckModal');
        const dateElement = document.getElementById('dailyCheckDate');
        const container = document.getElementById('dailyCheckList');
        
        const checkDate = dateStr ? new Date(dateStr) : new Date();
        dateElement.textContent = checkDate.toLocaleDateString('zh-CN', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            weekday: 'long'
        });
        
        const dateKey = this.formatDate(checkDate);
        const completedHabits = this.records[dateKey] || [];
        
        container.innerHTML = this.habits.map(habit => {
            const isCompleted = completedHabits.includes(habit.id);
            return `
                <div class="daily-check-item">
                    <div class="daily-check-checkbox ${isCompleted ? 'checked' : ''}" 
                         data-habit-id="${habit.id}"></div>
                    <div class="daily-check-icon" style="background-color: ${habit.color}">
                        <i class="${habit.icon}"></i>
                    </div>
                    <div class="daily-check-content">
                        <div class="daily-check-name">${habit.name}</div>
                        <div class="daily-check-description">${habit.description || '每天坚持就是进步'}</div>
                    </div>
                </div>
            `;
        }).join('');
        
        // 添加点击事件
        container.querySelectorAll('.daily-check-checkbox').forEach(checkbox => {
            checkbox.addEventListener('click', () => {
                checkbox.classList.toggle('checked');
            });
        });
        
        modal.dataset.date = dateKey;
        modal.classList.add('show');
    }

    // 设置习惯模态框事件
    setupHabitModalEvents() {
        // 图标选择
        document.querySelectorAll('.icon-option').forEach(option => {
            option.addEventListener('click', () => {
                const action = option.dataset.action;
                if (action === 'more') {
                    this.showMoreIcons();
                } else {
                    const icon = option.dataset.icon;
                    this.selectIcon(icon);
                    document.getElementById('habitIcon').value = icon;
                }
            });
        });

        // 颜色选择
        document.querySelectorAll('.color-option').forEach(option => {
            option.addEventListener('click', () => {
                const action = option.dataset.action;
                if (action === 'more') {
                    this.showMoreColors();
                } else {
                    const color = option.dataset.color;
                    this.selectColor(color);
                    document.getElementById('habitColor').value = color;
                }
            });
        });

        // 保存习惯
        document.getElementById('habitSaveBtn').addEventListener('click', () => {
            this.saveHabit();
        });

        // 取消按钮
        document.getElementById('habitCancelBtn').addEventListener('click', () => {
            this.hideModal('habitModal');
        });

        // 关闭按钮
        document.getElementById('habitModalClose').addEventListener('click', () => {
            this.hideModal('habitModal');
        });

        // 表单提交
        document.getElementById('habitForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveHabit();
        });

        // 图标模态框关闭事件
        document.getElementById('iconModalClose').addEventListener('click', () => {
            this.hideModal('iconModal');
        });

        // 颜色模态框关闭事件
        document.getElementById('colorModalClose').addEventListener('click', () => {
            this.hideModal('colorModal');
        });
    }

    // 设置管理模态框事件
    setupManageModalEvents() {
        document.getElementById('manageModalClose').addEventListener('click', () => {
            this.hideModal('manageModal');
        });
    }

    // 设置每日打卡模态框事件
    setupDailyCheckModalEvents() {
        document.getElementById('dailyCheckClose').addEventListener('click', () => {
            this.hideModal('dailyCheckModal');
        });

        document.getElementById('dailyCheckCancel').addEventListener('click', () => {
            this.hideModal('dailyCheckModal');
        });

        document.getElementById('dailyCheckSave').addEventListener('click', () => {
            this.saveDailyCheck();
        });
    }

    // 设置登录相关事件
    setupLoginEvents() {
        // 微信登录按钮
        const loginBtn = document.getElementById('wechatLoginBtn');
        if (loginBtn) {
            loginBtn.addEventListener('click', () => {
                this.wechatLogin();
            });
        }

        // 退出登录按钮
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                if (confirm('确定要退出登录吗？')) {
                    this.logout();
                }
            });
        }

        // 社区功能按钮点击事件
        document.querySelectorAll('.community-item').forEach(item => {
            item.addEventListener('click', () => {
                const action = item.dataset.action;
                this.handleCommunityAction(action);
            });
        });
    }

    // 处理社区功能点击
    handleCommunityAction(action) {
        if (!this.isLoggedIn()) {
            this.showMessage('请先登录后再使用社区功能');
            return;
        }

        switch(action) {
            case 'share-progress':
                this.showMessage('分享功能即将推出，敬请期待！');
                break;
            case 'find-partners':
                this.showMessage('寻找伙伴功能即将推出，敬请期待！');
                break;
            case 'join-community':
                this.showMessage('加入社区功能即将推出，敬请期待！');
                break;
            case 'leaderboard':
                this.showMessage('排行榜功能即将推出，敬请期待！');
                break;
            default:
                this.showMessage('功能开发中...');
        }
    }

    // 选择图标
    selectIcon(icon) {
        document.querySelectorAll('.icon-option').forEach(option => {
            option.classList.remove('selected');
            if (option.dataset.icon === icon) {
                option.classList.add('selected');
            }
        });
    }

    // 选择颜色
    selectColor(color) {
        document.querySelectorAll('.color-option').forEach(option => {
            option.classList.remove('selected');
            if (option.dataset.color === color) {
                option.classList.add('selected');
            }
        });
    }

    // 显示更多图标选择
    showMoreIcons() {
        const additionalIcons = [
            'fas fa-dumbbell', 'fas fa-book', 'fas fa-music', 'fas fa-palette',
            'fas fa-plane', 'fas fa-heart', 'fas fa-star', 'fas fa-coffee',
            'fas fa-gamepad', 'fas fa-camera', 'fas fa-laptop', 'fas fa-utensils'
        ];

        const modal = document.getElementById('iconModal');
        const iconContainer = document.getElementById('iconModalContent');
        
        // 生成图标网格
        let html = '';
        for (let i = 0; i < additionalIcons.length; i++) {
            html += `
                <div class="icon-option" data-icon="${additionalIcons[i]}">
                    <i class="${additionalIcons[i]}"></i>
                </div>
            `;
        }
        
        iconContainer.innerHTML = html;
        modal.classList.add('show');
        
        // 重新绑定事件
        modal.querySelectorAll('.icon-option').forEach(option => {
            option.addEventListener('click', () => {
                const icon = option.dataset.icon;
                this.selectIcon(icon);
                document.getElementById('habitIcon').value = icon;
                modal.classList.remove('show');
            });
        });
    }

    // 显示更多颜色选择（移除更多选项，增加莫兰迪色系补充）
    showMoreColors() {
        const additionalColors = [
            '#6C7B7F', '#8FA3A8', '#A0B8C0', '#B8CCD1', '#D4DDE1'
        ];

        const modal = document.getElementById('colorModal');
        const colorContainer = document.getElementById('colorModalContent');
        
        // 生成颜色网格
        let html = '';
        for (let i = 0; i < additionalColors.length; i++) {
            html += `
                <div class="color-option" data-color="${additionalColors[i]}">
                    <div class="color-circle" style="background-color: ${additionalColors[i]}"></div>
                </div>
            `;
        }
        
        colorContainer.innerHTML = html;
        modal.classList.add('show');
        
        // 重新绑定事件
        modal.querySelectorAll('.color-option').forEach(option => {
            option.addEventListener('click', () => {
                const color = option.dataset.color;
                this.selectColor(color);
                document.getElementById('habitColor').value = color;
                modal.classList.remove('show');
            });
        });
    }

    // 清除图标选择
    clearIconSelection() {
        document.querySelectorAll('.icon-option').forEach(option => {
            option.classList.remove('selected');
        });
    }

    // 清除颜色选择
    clearColorSelection() {
        document.querySelectorAll('.color-option').forEach(option => {
            option.classList.remove('selected');
        });
    }

    // 保存习惯
    saveHabit() {
        const name = document.getElementById('habitName').value.trim();
        const description = document.getElementById('habitDescription').value.trim();
        const icon = document.getElementById('habitIcon').value;
        const color = document.getElementById('habitColor').value;

        if (!name) {
            alert('请输入习惯名称');
            return;
        }

        if (!icon) {
            alert('请选择习惯图标');
            return;
        }

        if (!color) {
            alert('请选择习惯颜色');
            return;
        }

        const existingHabit = this.habits.find(h => h.name === name);
        const modalTitle = document.getElementById('habitModalTitle').textContent;
        
        if (modalTitle === '编辑习惯') {
            const habitId = parseInt(document.getElementById('habitForm').dataset.habitId || '0');
            const habit = this.habits.find(h => h.id === habitId);
            if (habit) {
                habit.name = name;
                habit.description = description;
                habit.icon = icon;
                habit.color = color;
            }
        } else {
            if (existingHabit) {
                alert('该习惯已存在');
                return;
            }
            
            const newHabit = {
                id: Date.now(),
                name,
                description,
                icon,
                color,
                createdAt: new Date().toISOString()
            };
            this.habits.push(newHabit);
        }

        this.saveHabits();
        this.hideModal('habitModal');
        this.renderDailyHabits();
        this.renderProfile();
        this.renderCalendar();
    }

    // 删除习惯
    deleteHabit(habitId) {
        if (confirm('确定要删除这个习惯吗？这将同时删除相关的打卡记录。')) {
            this.habits = this.habits.filter(h => h.id !== habitId);
            
            // 删除相关记录
            Object.keys(this.records).forEach(date => {
                this.records[date] = this.records[date].filter(id => id !== habitId);
                if (this.records[date].length === 0) {
                    delete this.records[date];
                }
            });
            
            this.saveHabits();
            this.saveRecords();
            this.hideModal('manageModal');
            this.renderDailyHabits();
            this.renderProfile();
            this.renderCalendar();
        }
    }

    // 保存每日打卡
    saveDailyCheck() {
        const modal = document.getElementById('dailyCheckModal');
        const dateKey = modal.dataset.date;
        const completedHabits = [];
        
        modal.querySelectorAll('.daily-check-checkbox.checked').forEach(checkbox => {
            completedHabits.push(parseInt(checkbox.dataset.habitId));
        });
        
        this.records[dateKey] = completedHabits;
        this.saveRecords();
        this.hideModal('dailyCheckModal');
        
        // 刷新当前页面
        switch(this.currentPage) {
            case 'daily-page':
                this.renderDailyHabits();
                break;
            case 'stats-page':
                this.renderCalendar();
                this.renderStats();
                break;
            case 'profile-page':
                this.renderProfile();
                break;
        }
    }

    // 隐藏模态框
    hideModal(modalId) {
        document.getElementById(modalId).classList.remove('show');
    }

    // 计算统计数据
    calculateStats() {
        const today = new Date();
        const stats = {
            totalDays: 0,
            weeklyRate: 0,
            monthlyRate: 0,
            yearlyRate: 0,
            bestStreak: 0,
            currentStreak: 0
        };

        // 总打卡天数
        stats.totalDays = Object.keys(this.records).filter(date => 
            this.records[date] && this.records[date].length > 0
        ).length;

        // 本周完成率
        const weekStart = this.getWeekStart(today);
        const weekRecords = this.getRecordsInPeriod(weekStart, today);
        const totalWeekDays = this.getDaysInPeriod(weekStart, today);
        stats.weeklyRate = totalWeekDays > 0 ? Math.round((weekRecords / totalWeekDays) * 100) : 0;

        // 本月完成率
        const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
        const monthRecords = this.getRecordsInPeriod(monthStart, today);
        const totalMonthDays = this.getDaysInPeriod(monthStart, today);
        stats.monthlyRate = totalMonthDays > 0 ? Math.round((monthRecords / totalMonthDays) * 100) : 0;

        // 年度完成率
        const yearStart = new Date(today.getFullYear(), 0, 1);
        const yearRecords = this.getRecordsInPeriod(yearStart, today);
        const totalYearDays = this.getDaysInPeriod(yearStart, today);
        stats.yearlyRate = totalYearDays > 0 ? Math.round((yearRecords / totalYearDays) * 100) : 0;

        // 连续天数计算
        const streaks = this.calculateStreaks();
        stats.bestStreak = Math.max(...Object.values(streaks), 0);
        stats.currentStreak = streaks.current || 0;

        return stats;
    }

    // 计算单个习惯的统计
    calculateHabitStats(habitId) {
        const habitRecords = Object.keys(this.records).filter(date => 
            this.records[date] && this.records[date].includes(habitId)
        );
        
        return {
            total: habitRecords.length,
            streak: this.calculateCurrentStreakForHabit(habitId)
        };
    }

    // 计算连续天数
    calculateStreaks() {
        const streaks = {};
        let currentStreak = 0;
        const today = new Date();
        
        this.habits.forEach(habit => {
            let streak = 0;
            let checkDate = new Date(today);
            
            while (true) {
                const dateStr = this.formatDate(checkDate);
                if (this.records[dateStr] && this.records[dateStr].includes(habit.id)) {
                    streak++;
                    checkDate.setDate(checkDate.getDate() - 1);
                } else {
                    break;
                }
            }
            
            streaks[habit.id] = streak;
        });
        
        // 计算总体当前连续天数
        let totalStreak = 0;
        let checkDate = new Date(today);
        
        while (true) {
            const dateStr = this.formatDate(checkDate);
            const dayRecords = this.records[dateStr] || [];
            
            if (dayRecords.length === this.habits.length && this.habits.length > 0) {
                totalStreak++;
                checkDate.setDate(checkDate.getDate() - 1);
            } else {
                break;
            }
        }
        
        streaks.current = totalStreak;
        return streaks;
    }

    // 计算单个习惯的当前连续天数
    calculateCurrentStreakForHabit(habitId) {
        let streak = 0;
        let checkDate = new Date();
        
        while (true) {
            const dateStr = this.formatDate(checkDate);
            if (this.records[dateStr] && this.records[dateStr].includes(habitId)) {
                streak++;
                checkDate.setDate(checkDate.getDate() - 1);
            } else {
                break;
            }
        }
        
        return streak;
    }

    // 获取指定期间内的打卡天数
    getRecordsInPeriod(startDate, endDate) {
        let count = 0;
        let checkDate = new Date(startDate);
        
        while (checkDate <= endDate) {
            const dateStr = this.formatDate(checkDate);
            if (this.records[dateStr] && this.records[dateStr].length > 0) {
                count++;
            }
            checkDate.setDate(checkDate.getDate() + 1);
        }
        
        return count;
    }

    // 获取指定期间的天数
    getDaysInPeriod(startDate, endDate) {
        const diffTime = Math.abs(endDate - startDate);
        return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    }

    // 获取周开始日期
    getWeekStart(date) {
        const start = new Date(date);
        const day = start.getDay();
        const diff = start.getDate() - day;
        start.setDate(diff);
        return start;
    }

    // 格式化日期
    formatDate(date) {
        return date.toISOString().split('T')[0];
    }

    // 加载习惯数据
    loadHabits() {
        const data = localStorage.getItem('habitTracker_habits');
        return data ? JSON.parse(data) : [];
    }

    // 保存习惯数据
    saveHabits() {
        localStorage.setItem('habitTracker_habits', JSON.stringify(this.habits));
    }

    // 加载记录数据
    loadRecords() {
        const data = localStorage.getItem('habitTracker_records');
        return data ? JSON.parse(data) : {};
    }

    // 保存记录数据
    saveRecords() {
        localStorage.setItem('habitTracker_records', JSON.stringify(this.records));
    }

    // 加载用户数据
    loadUser() {
        const data = localStorage.getItem('habitTracker_user');
        return data ? JSON.parse(data) : null;
    }

    // 保存用户数据
    saveUser() {
        localStorage.setItem('habitTracker_user', JSON.stringify(this.user));
    }

    // 微信登录
    wechatLogin() {
        // 模拟微信授权登录流程
        const mockUserData = {
            id: 'wechat_' + Date.now(),
            nickname: '微信用户',
            avatar: 'https://via.placeholder.com/60x60/07C160/FFFFFF?text=微',
            loginTime: new Date().toISOString(),
            provider: 'wechat'
        };
        
        this.user = mockUserData;
        this.saveUser();
        this.renderProfile();
        this.showMessage('登录成功！');
        
        return Promise.resolve(mockUserData);
    }

    // 退出登录
    logout() {
        this.user = null;
        localStorage.removeItem('habitTracker_user');
        this.renderProfile();
        this.showMessage('已退出登录');
    }

    // 检查登录状态
    isLoggedIn() {
        return this.user !== null;
    }

    // 显示消息提示
    showMessage(message, type = 'info') {
        // 创建消息元素
        const messageDiv = document.createElement('div');
        messageDiv.className = `message-toast message-${type}`;
        messageDiv.textContent = message;
        
        // 添加样式
        messageDiv.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
            color: white;
            padding: 12px 24px;
            border-radius: 8px;
            font-size: 14px;
            z-index: 10000;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            animation: slideInDown 0.3s ease;
        `;
        
        // 添加动画样式
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideInDown {
                from {
                    opacity: 0;
                    transform: translateX(-50%) translateY(-20px);
                }
                to {
                    opacity: 1;
                    transform: translateX(-50%) translateY(0);
                }
            }
            @keyframes slideOutUp {
                from {
                    opacity: 1;
                    transform: translateX(-50%) translateY(0);
                }
                to {
                    opacity: 0;
                    transform: translateX(-50%) translateY(-20px);
                }
            }
        `;
        document.head.appendChild(style);
        
        // 添加到页面
        document.body.appendChild(messageDiv);
        
        // 3秒后自动移除
        setTimeout(() => {
            messageDiv.style.animation = 'slideOutUp 0.3s ease';
            setTimeout(() => {
                if (messageDiv.parentNode) {
                    messageDiv.parentNode.removeChild(messageDiv);
                }
            }, 300);
        }, 3000);
    }
}

// 应用样式补充
const additionalStyles = `
<style>
.empty-state {
    text-align: center;
    padding: 40px 20px;
    color: #666;
}

.empty-state i {
    font-size: 3rem;
    color: #ddd;
    margin-bottom: 15px;
}

.empty-state p {
    margin: 5px 0;
}

.habit-today-item {
    animation: slideInUp 0.3s ease;
}

@keyframes slideInUp {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
</style>
`;

// 添加样式到页面
document.head.insertAdjacentHTML('beforeend', additionalStyles);

// 初始化应用
let habitTracker;
document.addEventListener('DOMContentLoaded', () => {
    habitTracker = new HabitTracker();
});

// 导出到全局作用域
window.habitTracker = HabitTracker;