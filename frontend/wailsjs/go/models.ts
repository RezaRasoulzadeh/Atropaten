export namespace domain {
	
	export class PrintLayout {
	    finishedWidthMM: string;
	    finishedHeightMM: string;
	    gapMM: string;
	    marginMM: string;
	    materialId: string;
	    materialName: string;
	    kind: string;
	    quantity: string;
	    consumedQuantity: string;
	    unit: string;
	    across: number;
	    rows: number;
	    itemsPerSheet: number;
	    sheets: string;
	    lengthMM: string;
	    rotated: boolean;
	    wastePercent: number;
	    wasteCostRial: number;
	    areaM2: string;
	    consumedAreaM2?: string;
	    printedAreaM2?: string;
	    wasteAreaM2?: string;
	    originalLengthMM?: string;
	
	    static createFrom(source: any = {}) {
	        return new PrintLayout(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.finishedWidthMM = source["finishedWidthMM"];
	        this.finishedHeightMM = source["finishedHeightMM"];
	        this.gapMM = source["gapMM"];
	        this.marginMM = source["marginMM"];
	        this.materialId = source["materialId"];
	        this.materialName = source["materialName"];
	        this.kind = source["kind"];
	        this.quantity = source["quantity"];
	        this.consumedQuantity = source["consumedQuantity"];
	        this.unit = source["unit"];
	        this.across = source["across"];
	        this.rows = source["rows"];
	        this.itemsPerSheet = source["itemsPerSheet"];
	        this.sheets = source["sheets"];
	        this.lengthMM = source["lengthMM"];
	        this.rotated = source["rotated"];
	        this.wastePercent = source["wastePercent"];
	        this.wasteCostRial = source["wasteCostRial"];
	        this.areaM2 = source["areaM2"];
	        this.consumedAreaM2 = source["consumedAreaM2"];
	        this.printedAreaM2 = source["printedAreaM2"];
	        this.wasteAreaM2 = source["wasteAreaM2"];
	        this.originalLengthMM = source["originalLengthMM"];
	    }
	}

}

export namespace main {
	
	export class AccountDTO {
	    id: string;
	    code: string;
	    name: string;
	    type: string;
	    active: boolean;
	    system: boolean;
	    balanceRial: number;
	
	    static createFrom(source: any = {}) {
	        return new AccountDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.code = source["code"];
	        this.name = source["name"];
	        this.type = source["type"];
	        this.active = source["active"];
	        this.system = source["system"];
	        this.balanceRial = source["balanceRial"];
	    }
	}
	export class AttachmentDTO {
	    id: string;
	    ownerType: string;
	    ownerId: string;
	    fileName: string;
	    path: string;
	    mimeType: string;
	    checksum: string;
	    category: string;
	    notes: string;
	    sizeBytes?: number;
	    createdAt: string;
	
	    static createFrom(source: any = {}) {
	        return new AttachmentDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.ownerType = source["ownerType"];
	        this.ownerId = source["ownerId"];
	        this.fileName = source["fileName"];
	        this.path = source["path"];
	        this.mimeType = source["mimeType"];
	        this.checksum = source["checksum"];
	        this.category = source["category"];
	        this.notes = source["notes"];
	        this.sizeBytes = source["sizeBytes"];
	        this.createdAt = source["createdAt"];
	    }
	}
	export class AttachmentPreviewDTO {
	    fileName: string;
	    mimeType: string;
	    contentBase64: string;
	
	    static createFrom(source: any = {}) {
	        return new AttachmentPreviewDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.fileName = source["fileName"];
	        this.mimeType = source["mimeType"];
	        this.contentBase64 = source["contentBase64"];
	    }
	}
	export class BackupInfoDTO {
	    path: string;
	    createdAt: string;
	    applicationVersion: string;
	    schemaVersion: number;
	    sizeBytes: number;
	    managedFileCount: number;
	
	    static createFrom(source: any = {}) {
	        return new BackupInfoDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.path = source["path"];
	        this.createdAt = source["createdAt"];
	        this.applicationVersion = source["applicationVersion"];
	        this.schemaVersion = source["schemaVersion"];
	        this.sizeBytes = source["sizeBytes"];
	        this.managedFileCount = source["managedFileCount"];
	    }
	}
	export class CheckDTO {
	    id: string;
	    checkNumber: string;
	    direction: string;
	    bank: string;
	    branch: string;
	    accountDescriptor: string;
	    payerPayee: string;
	    customerId: string;
	    supplierId: string;
	    sourceType: string;
	    sourceId: string;
	    financialAccountId: string;
	    notes: string;
	    status: string;
	    issueDate: string;
	    dueDate: string;
	    createdAt: string;
	    updatedAt: string;
	    amountRial: number;
	
	    static createFrom(source: any = {}) {
	        return new CheckDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.checkNumber = source["checkNumber"];
	        this.direction = source["direction"];
	        this.bank = source["bank"];
	        this.branch = source["branch"];
	        this.accountDescriptor = source["accountDescriptor"];
	        this.payerPayee = source["payerPayee"];
	        this.customerId = source["customerId"];
	        this.supplierId = source["supplierId"];
	        this.sourceType = source["sourceType"];
	        this.sourceId = source["sourceId"];
	        this.financialAccountId = source["financialAccountId"];
	        this.notes = source["notes"];
	        this.status = source["status"];
	        this.issueDate = source["issueDate"];
	        this.dueDate = source["dueDate"];
	        this.createdAt = source["createdAt"];
	        this.updatedAt = source["updatedAt"];
	        this.amountRial = source["amountRial"];
	    }
	}
	export class CheckEventDTO {
	    id: string;
	    checkId: string;
	    fromStatus: string;
	    toStatus: string;
	    note: string;
	    journalEntryId: string;
	    occurredAt: string;
	
	    static createFrom(source: any = {}) {
	        return new CheckEventDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.checkId = source["checkId"];
	        this.fromStatus = source["fromStatus"];
	        this.toStatus = source["toStatus"];
	        this.note = source["note"];
	        this.journalEntryId = source["journalEntryId"];
	        this.occurredAt = source["occurredAt"];
	    }
	}
	export class CheckInputDTO {
	    id: string;
	    checkNumber: string;
	    direction: string;
	    bank: string;
	    branch: string;
	    accountDescriptor: string;
	    payerPayee: string;
	    customerId: string;
	    supplierId: string;
	    sourceType: string;
	    sourceId: string;
	    financialAccountId: string;
	    notes: string;
	    issueDate: string;
	    dueDate: string;
	    status: string;
	    amountRial: number;
	
	    static createFrom(source: any = {}) {
	        return new CheckInputDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.checkNumber = source["checkNumber"];
	        this.direction = source["direction"];
	        this.bank = source["bank"];
	        this.branch = source["branch"];
	        this.accountDescriptor = source["accountDescriptor"];
	        this.payerPayee = source["payerPayee"];
	        this.customerId = source["customerId"];
	        this.supplierId = source["supplierId"];
	        this.sourceType = source["sourceType"];
	        this.sourceId = source["sourceId"];
	        this.financialAccountId = source["financialAccountId"];
	        this.notes = source["notes"];
	        this.issueDate = source["issueDate"];
	        this.dueDate = source["dueDate"];
	        this.status = source["status"];
	        this.amountRial = source["amountRial"];
	    }
	}
	export class CustomerDTO {
	    id: string;
	    name: string;
	    phone: string;
	    email: string;
	    address: string;
	    notes: string;
	    active: boolean;
	    createdAt: string;
	    updatedAt: string;
	
	    static createFrom(source: any = {}) {
	        return new CustomerDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	        this.phone = source["phone"];
	        this.email = source["email"];
	        this.address = source["address"];
	        this.notes = source["notes"];
	        this.active = source["active"];
	        this.createdAt = source["createdAt"];
	        this.updatedAt = source["updatedAt"];
	    }
	}
	export class CustomerFinancialDTO {
	    customerId: string;
	    receivableRial: number;
	    creditRial: number;
	
	    static createFrom(source: any = {}) {
	        return new CustomerFinancialDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.customerId = source["customerId"];
	        this.receivableRial = source["receivableRial"];
	        this.creditRial = source["creditRial"];
	    }
	}
	export class CustomerInput {
	    name: string;
	    phone: string;
	    email: string;
	    address: string;
	    notes: string;
	
	    static createFrom(source: any = {}) {
	        return new CustomerInput(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.name = source["name"];
	        this.phone = source["phone"];
	        this.email = source["email"];
	        this.address = source["address"];
	        this.notes = source["notes"];
	    }
	}
	export class DashboardActivityDTO {
	    id: string;
	    date: string;
	    label: string;
	    detail: string;
	    direction: string;
	    amountRial: number;
	
	    static createFrom(source: any = {}) {
	        return new DashboardActivityDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.date = source["date"];
	        this.label = source["label"];
	        this.detail = source["detail"];
	        this.direction = source["direction"];
	        this.amountRial = source["amountRial"];
	    }
	}
	export class DashboardAttentionDTO {
	    label: string;
	    detail: string;
	    date: string;
	    kind: string;
	    amountRial: number;
	
	    static createFrom(source: any = {}) {
	        return new DashboardAttentionDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.label = source["label"];
	        this.detail = source["detail"];
	        this.date = source["date"];
	        this.kind = source["kind"];
	        this.amountRial = source["amountRial"];
	    }
	}
	export class DashboardProductionDTO {
	    id: string;
	    orderId: string;
	    orderNumber: string;
	    customer: string;
	    service: string;
	    status: string;
	    dueDate: string;
	
	    static createFrom(source: any = {}) {
	        return new DashboardProductionDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.orderId = source["orderId"];
	        this.orderNumber = source["orderNumber"];
	        this.customer = source["customer"];
	        this.service = source["service"];
	        this.status = source["status"];
	        this.dueDate = source["dueDate"];
	    }
	}
	export class DashboardLowStockDTO {
	    id: string;
	    name: string;
	    unit: string;
	    availableUnits: number;
	    reorderLevelUnits: number;
	    averageCostRial: number;
	    valueRial: number;
	
	    static createFrom(source: any = {}) {
	        return new DashboardLowStockDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	        this.unit = source["unit"];
	        this.availableUnits = source["availableUnits"];
	        this.reorderLevelUnits = source["reorderLevelUnits"];
	        this.averageCostRial = source["averageCostRial"];
	        this.valueRial = source["valueRial"];
	    }
	}
	export class DashboardPipelineDTO {
	    status: string;
	    count: number;
	
	    static createFrom(source: any = {}) {
	        return new DashboardPipelineDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.status = source["status"];
	        this.count = source["count"];
	    }
	}
	export class DashboardTrendDTO {
	    date: string;
	    revenueRial: number;
	    grossProfitRial: number;
	
	    static createFrom(source: any = {}) {
	        return new DashboardTrendDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.date = source["date"];
	        this.revenueRial = source["revenueRial"];
	        this.grossProfitRial = source["grossProfitRial"];
	    }
	}
	export class DashboardOrderDTO {
	    id: string;
	    orderNumber: string;
	    customer: string;
	    commercialStatus: string;
	    fulfillmentStatus: string;
	    dueDate: string;
	    totalRial: number;
	    referenceCount: number;
	
	    static createFrom(source: any = {}) {
	        return new DashboardOrderDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.orderNumber = source["orderNumber"];
	        this.customer = source["customer"];
	        this.commercialStatus = source["commercialStatus"];
	        this.fulfillmentStatus = source["fulfillmentStatus"];
	        this.dueDate = source["dueDate"];
	        this.totalRial = source["totalRial"];
	        this.referenceCount = source["referenceCount"];
	    }
	}
	export class DashboardDTO {
	    ordersNeedingAttention: DashboardOrderDTO[];
	    trend: DashboardTrendDTO[];
	    pipeline: DashboardPipelineDTO[];
	    startDate: string;
	    endDate: string;
	    revenueRial: number;
	    grossProfitRial: number;
	    cashRial: number;
	    bankRial: number;
	    receivableRial: number;
	    payableRial: number;
	    openInvoiceCount: number;
	    dueOrderCount: number;
	    overdueOrderCount: number;
	    inProductionCount: number;
	    readyOrderCount: number;
	    attention: DashboardAttentionDTO[];
	    lowStock: DashboardLowStockDTO[];
	    production: DashboardProductionDTO[];
	    recentActivity: DashboardActivityDTO[];
	
	    static createFrom(source: any = {}) {
	        return new DashboardDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.ordersNeedingAttention = this.convertValues(source["ordersNeedingAttention"], DashboardOrderDTO);
	        this.trend = this.convertValues(source["trend"], DashboardTrendDTO);
	        this.pipeline = this.convertValues(source["pipeline"], DashboardPipelineDTO);
	        this.startDate = source["startDate"];
	        this.endDate = source["endDate"];
	        this.revenueRial = source["revenueRial"];
	        this.grossProfitRial = source["grossProfitRial"];
	        this.cashRial = source["cashRial"];
	        this.bankRial = source["bankRial"];
	        this.receivableRial = source["receivableRial"];
	        this.payableRial = source["payableRial"];
	        this.openInvoiceCount = source["openInvoiceCount"];
	        this.dueOrderCount = source["dueOrderCount"];
	        this.overdueOrderCount = source["overdueOrderCount"];
	        this.inProductionCount = source["inProductionCount"];
	        this.readyOrderCount = source["readyOrderCount"];
	        this.attention = this.convertValues(source["attention"], DashboardAttentionDTO);
	        this.lowStock = this.convertValues(source["lowStock"], DashboardLowStockDTO);
	        this.production = this.convertValues(source["production"], DashboardProductionDTO);
	        this.recentActivity = this.convertValues(source["recentActivity"], DashboardActivityDTO);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	
	
	
	
	
	export class DataPathsDTO {
	    root: string;
	    database: string;
	    attachments: string;
	    backups: string;
	    applicationVersion: string;
	    schemaVersion: number;
	
	    static createFrom(source: any = {}) {
	        return new DataPathsDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.root = source["root"];
	        this.database = source["database"];
	        this.attachments = source["attachments"];
	        this.backups = source["backups"];
	        this.applicationVersion = source["applicationVersion"];
	        this.schemaVersion = source["schemaVersion"];
	    }
	}
	export class ExpenseDTO {
	    id: string;
	    expenseNumber: string;
	    expenseDate: string;
	    categoryAccountId: string;
	    payee: string;
	    supplierId: string;
	    description: string;
	    amountRial: number;
	    paymentMethod: string;
	    paymentStatus: string;
	    financialAccountId: string;
	    notes: string;
	    status: string;
	    journalEntryId: string;
	    idempotencyKey: string;
	    createdAt: string;
	    updatedAt: string;
	
	    static createFrom(source: any = {}) {
	        return new ExpenseDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.expenseNumber = source["expenseNumber"];
	        this.expenseDate = source["expenseDate"];
	        this.categoryAccountId = source["categoryAccountId"];
	        this.payee = source["payee"];
	        this.supplierId = source["supplierId"];
	        this.description = source["description"];
	        this.amountRial = source["amountRial"];
	        this.paymentMethod = source["paymentMethod"];
	        this.paymentStatus = source["paymentStatus"];
	        this.financialAccountId = source["financialAccountId"];
	        this.notes = source["notes"];
	        this.status = source["status"];
	        this.journalEntryId = source["journalEntryId"];
	        this.idempotencyKey = source["idempotencyKey"];
	        this.createdAt = source["createdAt"];
	        this.updatedAt = source["updatedAt"];
	    }
	}
	export class ExpenseInputDTO {
	    id: string;
	    expenseDate: string;
	    categoryAccountId: string;
	    payee: string;
	    supplierId: string;
	    description: string;
	    amountRial: number;
	    paymentMethod: string;
	    financialAccountId: string;
	    notes: string;
	    idempotencyKey: string;
	
	    static createFrom(source: any = {}) {
	        return new ExpenseInputDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.expenseDate = source["expenseDate"];
	        this.categoryAccountId = source["categoryAccountId"];
	        this.payee = source["payee"];
	        this.supplierId = source["supplierId"];
	        this.description = source["description"];
	        this.amountRial = source["amountRial"];
	        this.paymentMethod = source["paymentMethod"];
	        this.financialAccountId = source["financialAccountId"];
	        this.notes = source["notes"];
	        this.idempotencyKey = source["idempotencyKey"];
	    }
	}
	export class FinancialAccountDTO {
	    id: string;
	    name: string;
	    type: string;
	    bankName: string;
	    accountNumber: string;
	    cardNumber: string;
	    ledgerAccountId: string;
	    details: string;
	    active: boolean;
	    ownerIds: string[];
	    balanceRial: number;
	
	    static createFrom(source: any = {}) {
	        return new FinancialAccountDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	        this.type = source["type"];
	        this.bankName = source["bankName"];
	        this.accountNumber = source["accountNumber"];
	        this.cardNumber = source["cardNumber"];
	        this.ledgerAccountId = source["ledgerAccountId"];
	        this.details = source["details"];
	        this.active = source["active"];
	        this.ownerIds = source["ownerIds"];
	        this.balanceRial = source["balanceRial"];
	    }
	}
	export class FinancialAccountInputDTO {
	    id: string;
	    name: string;
	    type: string;
	    bankName: string;
	    accountNumber: string;
	    cardNumber: string;
	    details: string;
	    ownerIds: string[];
	
	    static createFrom(source: any = {}) {
	        return new FinancialAccountInputDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	        this.type = source["type"];
	        this.bankName = source["bankName"];
	        this.accountNumber = source["accountNumber"];
	        this.cardNumber = source["cardNumber"];
	        this.details = source["details"];
	        this.ownerIds = source["ownerIds"];
	    }
	}
	export class FinishedSizeOptionDTO {
	    id: string;
	    code: string;
	    label: string;
	    widthMM: string;
	    heightMM: string;
	    position: number;
	    active: boolean;
	
	    static createFrom(source: any = {}) {
	        return new FinishedSizeOptionDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.code = source["code"];
	        this.label = source["label"];
	        this.widthMM = source["widthMM"];
	        this.heightMM = source["heightMM"];
	        this.position = source["position"];
	        this.active = source["active"];
	    }
	}
	export class FinishedSizeDTO {
	    parameterKey: string;
	    quantityParameterKey: string;
	    widthParameterKey: string;
	    heightParameterKey: string;
	    allowCustom: boolean;
	    allowRotation: boolean;
	    options: FinishedSizeOptionDTO[];
	
	    static createFrom(source: any = {}) {
	        return new FinishedSizeDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.parameterKey = source["parameterKey"];
	        this.quantityParameterKey = source["quantityParameterKey"];
	        this.widthParameterKey = source["widthParameterKey"];
	        this.heightParameterKey = source["heightParameterKey"];
	        this.allowCustom = source["allowCustom"];
	        this.allowRotation = source["allowRotation"];
	        this.options = this.convertValues(source["options"], FinishedSizeOptionDTO);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class FinishedSizeOptionInput {
	    id: string;
	    code: string;
	    label: string;
	    widthMM: string;
	    heightMM: string;
	    position: number;
	    active: boolean;
	
	    static createFrom(source: any = {}) {
	        return new FinishedSizeOptionInput(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.code = source["code"];
	        this.label = source["label"];
	        this.widthMM = source["widthMM"];
	        this.heightMM = source["heightMM"];
	        this.position = source["position"];
	        this.active = source["active"];
	    }
	}
	export class FinishedSizeInput {
	    parameterKey: string;
	    quantityParameterKey: string;
	    widthParameterKey: string;
	    heightParameterKey: string;
	    allowCustom: boolean;
	    allowRotation: boolean;
	    options: FinishedSizeOptionInput[];
	
	    static createFrom(source: any = {}) {
	        return new FinishedSizeInput(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.parameterKey = source["parameterKey"];
	        this.quantityParameterKey = source["quantityParameterKey"];
	        this.widthParameterKey = source["widthParameterKey"];
	        this.heightParameterKey = source["heightParameterKey"];
	        this.allowCustom = source["allowCustom"];
	        this.allowRotation = source["allowRotation"];
	        this.options = this.convertValues(source["options"], FinishedSizeOptionInput);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	
	
	export class ProfitAllocationDTO {
	    id: string;
	    periodId: string;
	    ownerId: string;
	    position: number;
	    profitSharingBps: number;
	    amountRial: number;
	
	    static createFrom(source: any = {}) {
	        return new ProfitAllocationDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.periodId = source["periodId"];
	        this.ownerId = source["ownerId"];
	        this.position = source["position"];
	        this.profitSharingBps = source["profitSharingBps"];
	        this.amountRial = source["amountRial"];
	    }
	}
	export class FiscalPeriodDTO {
	    id: string;
	    name: string;
	    status: string;
	    notes: string;
	    closingJournalEntryId: string;
	    idempotencyKey: string;
	    startDate: string;
	    endDate: string;
	    closedAt: string;
	    createdAt: string;
	    updatedAt: string;
	    revenueRial: number;
	    cogsRial: number;
	    expensesRial: number;
	    profitLossRial: number;
	    allocations: ProfitAllocationDTO[];
	    previewAllocations: ProfitAllocationDTO[];
	
	    static createFrom(source: any = {}) {
	        return new FiscalPeriodDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	        this.status = source["status"];
	        this.notes = source["notes"];
	        this.closingJournalEntryId = source["closingJournalEntryId"];
	        this.idempotencyKey = source["idempotencyKey"];
	        this.startDate = source["startDate"];
	        this.endDate = source["endDate"];
	        this.closedAt = source["closedAt"];
	        this.createdAt = source["createdAt"];
	        this.updatedAt = source["updatedAt"];
	        this.revenueRial = source["revenueRial"];
	        this.cogsRial = source["cogsRial"];
	        this.expensesRial = source["expensesRial"];
	        this.profitLossRial = source["profitLossRial"];
	        this.allocations = this.convertValues(source["allocations"], ProfitAllocationDTO);
	        this.previewAllocations = this.convertValues(source["previewAllocations"], ProfitAllocationDTO);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class FiscalPeriodInputDTO {
	    id: string;
	    name: string;
	    startDate: string;
	    endDate: string;
	    notes: string;
	    idempotencyKey: string;
	
	    static createFrom(source: any = {}) {
	        return new FiscalPeriodInputDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	        this.startDate = source["startDate"];
	        this.endDate = source["endDate"];
	        this.notes = source["notes"];
	        this.idempotencyKey = source["idempotencyKey"];
	    }
	}
	export class InventoryMovementDTO {
	    id: string;
	    materialId: string;
	    occurredAt: string;
	    movementType: string;
	    quantityDelta: string;
	    unitCostRial: number;
	    totalCostRial: number;
	    referenceType: string;
	    referenceId: string;
	    note: string;
	    createdAt: string;
	
	    static createFrom(source: any = {}) {
	        return new InventoryMovementDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.materialId = source["materialId"];
	        this.occurredAt = source["occurredAt"];
	        this.movementType = source["movementType"];
	        this.quantityDelta = source["quantityDelta"];
	        this.unitCostRial = source["unitCostRial"];
	        this.totalCostRial = source["totalCostRial"];
	        this.referenceType = source["referenceType"];
	        this.referenceId = source["referenceId"];
	        this.note = source["note"];
	        this.createdAt = source["createdAt"];
	    }
	}
	export class InventoryReservationDTO {
	    id: string;
	    materialId: string;
	    orderId: string;
	    orderItemId: string;
	    productionJobId: string;
	    quantity: string;
	    status: string;
	    createdAt: string;
	    updatedAt: string;
	
	    static createFrom(source: any = {}) {
	        return new InventoryReservationDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.materialId = source["materialId"];
	        this.orderId = source["orderId"];
	        this.orderItemId = source["orderItemId"];
	        this.productionJobId = source["productionJobId"];
	        this.quantity = source["quantity"];
	        this.status = source["status"];
	        this.createdAt = source["createdAt"];
	        this.updatedAt = source["updatedAt"];
	    }
	}
	export class InventoryReservationInput {
	    materialId: string;
	    orderId: string;
	    orderItemId: string;
	    productionJobId: string;
	    quantity: string;
	
	    static createFrom(source: any = {}) {
	        return new InventoryReservationInput(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.materialId = source["materialId"];
	        this.orderId = source["orderId"];
	        this.orderItemId = source["orderItemId"];
	        this.productionJobId = source["productionJobId"];
	        this.quantity = source["quantity"];
	    }
	}
	export class InvoiceItemDTO {
	    id: string;
	    orderItemId: string;
	    description: string;
	    serviceId: string;
	    quantityUnit: string;
	    notes: string;
	    position: number;
	    quantity: string;
	    unitPriceRial: number;
	    lineTotalRial: number;
	
	    static createFrom(source: any = {}) {
	        return new InvoiceItemDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.orderItemId = source["orderItemId"];
	        this.description = source["description"];
	        this.serviceId = source["serviceId"];
	        this.quantityUnit = source["quantityUnit"];
	        this.notes = source["notes"];
	        this.position = source["position"];
	        this.quantity = source["quantity"];
	        this.unitPriceRial = source["unitPriceRial"];
	        this.lineTotalRial = source["lineTotalRial"];
	    }
	}
	export class InvoiceDTO {
	    id: string;
	    invoiceNumber: string;
	    customerId: string;
	    customerName: string;
	    customerPhone: string;
	    orderId: string;
	    issueDate: string;
	    dueDate: string;
	    status: string;
	    notes: string;
	    subtotalRial: number;
	    discountRial: number;
	    totalRial: number;
	    paidRial: number;
	    remainingRial: number;
	    accountingJournalEntryId: string;
	    cogsJournalEntryId: string;
	    createdAt: string;
	    updatedAt: string;
	    items: InvoiceItemDTO[];
	
	    static createFrom(source: any = {}) {
	        return new InvoiceDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.invoiceNumber = source["invoiceNumber"];
	        this.customerId = source["customerId"];
	        this.customerName = source["customerName"];
	        this.customerPhone = source["customerPhone"];
	        this.orderId = source["orderId"];
	        this.issueDate = source["issueDate"];
	        this.dueDate = source["dueDate"];
	        this.status = source["status"];
	        this.notes = source["notes"];
	        this.subtotalRial = source["subtotalRial"];
	        this.discountRial = source["discountRial"];
	        this.totalRial = source["totalRial"];
	        this.paidRial = source["paidRial"];
	        this.remainingRial = source["remainingRial"];
	        this.accountingJournalEntryId = source["accountingJournalEntryId"];
	        this.cogsJournalEntryId = source["cogsJournalEntryId"];
	        this.createdAt = source["createdAt"];
	        this.updatedAt = source["updatedAt"];
	        this.items = this.convertValues(source["items"], InvoiceItemDTO);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	
	export class JournalLineDTO {
	    id: string;
	    accountId: string;
	    partyType: string;
	    partyId: string;
	    memo: string;
	    position: number;
	    debitRial: number;
	    creditRial: number;
	
	    static createFrom(source: any = {}) {
	        return new JournalLineDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.accountId = source["accountId"];
	        this.partyType = source["partyType"];
	        this.partyId = source["partyId"];
	        this.memo = source["memo"];
	        this.position = source["position"];
	        this.debitRial = source["debitRial"];
	        this.creditRial = source["creditRial"];
	    }
	}
	export class JournalEntryDTO {
	    id: string;
	    entryNumber: string;
	    description: string;
	    sourceType: string;
	    sourceId: string;
	    reversalOfId: string;
	    postedAt: string;
	    createdAt: string;
	    lines: JournalLineDTO[];
	
	    static createFrom(source: any = {}) {
	        return new JournalEntryDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.entryNumber = source["entryNumber"];
	        this.description = source["description"];
	        this.sourceType = source["sourceType"];
	        this.sourceId = source["sourceId"];
	        this.reversalOfId = source["reversalOfId"];
	        this.postedAt = source["postedAt"];
	        this.createdAt = source["createdAt"];
	        this.lines = this.convertValues(source["lines"], JournalLineDTO);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	
	export class LoanInstallmentDTO {
	    id: string;
	    position: number;
	    dueDate: string;
	    principalRial: number;
	    interestFeeRial: number;
	    totalDueRial: number;
	    paidPrincipalRial: number;
	    paidInterestRial: number;
	    paidRial: number;
	    remainingRial: number;
	    overdueRial: number;
	    status: string;
	
	    static createFrom(source: any = {}) {
	        return new LoanInstallmentDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.position = source["position"];
	        this.dueDate = source["dueDate"];
	        this.principalRial = source["principalRial"];
	        this.interestFeeRial = source["interestFeeRial"];
	        this.totalDueRial = source["totalDueRial"];
	        this.paidPrincipalRial = source["paidPrincipalRial"];
	        this.paidInterestRial = source["paidInterestRial"];
	        this.paidRial = source["paidRial"];
	        this.remainingRial = source["remainingRial"];
	        this.overdueRial = source["overdueRial"];
	        this.status = source["status"];
	    }
	}
	export class LoanDTO {
	    id: string;
	    loanNumber: string;
	    direction: string;
	    counterpartyName: string;
	    customerId: string;
	    supplierId: string;
	    startDate: string;
	    endDate: string;
	    status: string;
	    notes: string;
	    financialAccountId: string;
	    journalEntryId: string;
	    idempotencyKey: string;
	    createdAt: string;
	    updatedAt: string;
	    principalRial: number;
	    interestFeeRial: number;
	    paidPrincipalRial: number;
	    paidInterestRial: number;
	    remainingPrincipalRial: number;
	    remainingInterestRial: number;
	    overdueRial: number;
	    installments: LoanInstallmentDTO[];
	
	    static createFrom(source: any = {}) {
	        return new LoanDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.loanNumber = source["loanNumber"];
	        this.direction = source["direction"];
	        this.counterpartyName = source["counterpartyName"];
	        this.customerId = source["customerId"];
	        this.supplierId = source["supplierId"];
	        this.startDate = source["startDate"];
	        this.endDate = source["endDate"];
	        this.status = source["status"];
	        this.notes = source["notes"];
	        this.financialAccountId = source["financialAccountId"];
	        this.journalEntryId = source["journalEntryId"];
	        this.idempotencyKey = source["idempotencyKey"];
	        this.createdAt = source["createdAt"];
	        this.updatedAt = source["updatedAt"];
	        this.principalRial = source["principalRial"];
	        this.interestFeeRial = source["interestFeeRial"];
	        this.paidPrincipalRial = source["paidPrincipalRial"];
	        this.paidInterestRial = source["paidInterestRial"];
	        this.remainingPrincipalRial = source["remainingPrincipalRial"];
	        this.remainingInterestRial = source["remainingInterestRial"];
	        this.overdueRial = source["overdueRial"];
	        this.installments = this.convertValues(source["installments"], LoanInstallmentDTO);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class LoanInstallmentInputDTO {
	    id: string;
	    dueDate: string;
	    principalRial: number;
	    interestFeeRial: number;
	
	    static createFrom(source: any = {}) {
	        return new LoanInstallmentInputDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.dueDate = source["dueDate"];
	        this.principalRial = source["principalRial"];
	        this.interestFeeRial = source["interestFeeRial"];
	    }
	}
	export class LoanInputDTO {
	    id: string;
	    direction: string;
	    counterpartyName: string;
	    customerId: string;
	    supplierId: string;
	    startDate: string;
	    endDate: string;
	    notes: string;
	    financialAccountId: string;
	    idempotencyKey: string;
	    principalRial: number;
	    interestFeeRial: number;
	    installmentCount: number;
	    installments: LoanInstallmentInputDTO[];
	
	    static createFrom(source: any = {}) {
	        return new LoanInputDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.direction = source["direction"];
	        this.counterpartyName = source["counterpartyName"];
	        this.customerId = source["customerId"];
	        this.supplierId = source["supplierId"];
	        this.startDate = source["startDate"];
	        this.endDate = source["endDate"];
	        this.notes = source["notes"];
	        this.financialAccountId = source["financialAccountId"];
	        this.idempotencyKey = source["idempotencyKey"];
	        this.principalRial = source["principalRial"];
	        this.interestFeeRial = source["interestFeeRial"];
	        this.installmentCount = source["installmentCount"];
	        this.installments = this.convertValues(source["installments"], LoanInstallmentInputDTO);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	
	
	export class LoanPaymentAllocationDTO {
	    id: string;
	    paymentId: string;
	    installmentId: string;
	    position: number;
	    principalRial: number;
	    interestRial: number;
	
	    static createFrom(source: any = {}) {
	        return new LoanPaymentAllocationDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.paymentId = source["paymentId"];
	        this.installmentId = source["installmentId"];
	        this.position = source["position"];
	        this.principalRial = source["principalRial"];
	        this.interestRial = source["interestRial"];
	    }
	}
	export class LoanPaymentAllocationInputDTO {
	    installmentId: string;
	    principalRial: number;
	    interestRial: number;
	
	    static createFrom(source: any = {}) {
	        return new LoanPaymentAllocationInputDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.installmentId = source["installmentId"];
	        this.principalRial = source["principalRial"];
	        this.interestRial = source["interestRial"];
	    }
	}
	export class LoanPaymentDTO {
	    id: string;
	    paymentNumber: string;
	    loanId: string;
	    financialAccountId: string;
	    paidAt: string;
	    notes: string;
	    status: string;
	    journalEntryId: string;
	    idempotencyKey: string;
	    amountRial: number;
	    principalRial: number;
	    interestRial: number;
	    allocations: LoanPaymentAllocationDTO[];
	
	    static createFrom(source: any = {}) {
	        return new LoanPaymentDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.paymentNumber = source["paymentNumber"];
	        this.loanId = source["loanId"];
	        this.financialAccountId = source["financialAccountId"];
	        this.paidAt = source["paidAt"];
	        this.notes = source["notes"];
	        this.status = source["status"];
	        this.journalEntryId = source["journalEntryId"];
	        this.idempotencyKey = source["idempotencyKey"];
	        this.amountRial = source["amountRial"];
	        this.principalRial = source["principalRial"];
	        this.interestRial = source["interestRial"];
	        this.allocations = this.convertValues(source["allocations"], LoanPaymentAllocationDTO);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class LoanPaymentInputDTO {
	    id: string;
	    loanId: string;
	    financialAccountId: string;
	    paidAt: string;
	    notes: string;
	    idempotencyKey: string;
	    amountRial: number;
	    principalRial: number;
	    interestRial: number;
	    allocations: LoanPaymentAllocationInputDTO[];
	
	    static createFrom(source: any = {}) {
	        return new LoanPaymentInputDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.loanId = source["loanId"];
	        this.financialAccountId = source["financialAccountId"];
	        this.paidAt = source["paidAt"];
	        this.notes = source["notes"];
	        this.idempotencyKey = source["idempotencyKey"];
	        this.amountRial = source["amountRial"];
	        this.principalRial = source["principalRial"];
	        this.interestRial = source["interestRial"];
	        this.allocations = this.convertValues(source["allocations"], LoanPaymentAllocationInputDTO);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class MachineRateDTO {
	    id: string;
	    name: string;
	    selectorValue: string;
	    selectorPredefinedKey: string;
	    rateBasis: string;
	    rateRial: number;
	    setupCostRial: number;
	    active: boolean;
	
	    static createFrom(source: any = {}) {
	        return new MachineRateDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	        this.selectorValue = source["selectorValue"];
	        this.selectorPredefinedKey = source["selectorPredefinedKey"];
	        this.rateBasis = source["rateBasis"];
	        this.rateRial = source["rateRial"];
	        this.setupCostRial = source["setupCostRial"];
	        this.active = source["active"];
	    }
	}
	export class MachineDTO {
	    id: string;
	    name: string;
	    code: string;
	    category: string;
	    imagePath: string;
	    rateBasis: string;
	    rateRial: number;
	    setupCostRial: number;
	    notes: string;
	    active: boolean;
	    createdAt: string;
	    updatedAt: string;
	    rates: MachineRateDTO[];
	
	    static createFrom(source: any = {}) {
	        return new MachineDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	        this.code = source["code"];
	        this.category = source["category"];
	        this.imagePath = source["imagePath"];
	        this.rateBasis = source["rateBasis"];
	        this.rateRial = source["rateRial"];
	        this.setupCostRial = source["setupCostRial"];
	        this.notes = source["notes"];
	        this.active = source["active"];
	        this.createdAt = source["createdAt"];
	        this.updatedAt = source["updatedAt"];
	        this.rates = this.convertValues(source["rates"], MachineRateDTO);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class MachineRateInput {
	    id: string;
	    name: string;
	    selectorValue: string;
	    selectorPredefinedKey: string;
	    rateBasis: string;
	    rateRial: number;
	    setupCostRial: number;
	    active: boolean;
	
	    static createFrom(source: any = {}) {
	        return new MachineRateInput(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	        this.selectorValue = source["selectorValue"];
	        this.selectorPredefinedKey = source["selectorPredefinedKey"];
	        this.rateBasis = source["rateBasis"];
	        this.rateRial = source["rateRial"];
	        this.setupCostRial = source["setupCostRial"];
	        this.active = source["active"];
	    }
	}
	export class MachineInput {
	    name: string;
	    code: string;
	    category: string;
	    imagePath: string;
	    rateBasis: string;
	    rateRial: number;
	    setupCostRial: number;
	    notes: string;
	    rates: MachineRateInput[];
	
	    static createFrom(source: any = {}) {
	        return new MachineInput(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.name = source["name"];
	        this.code = source["code"];
	        this.category = source["category"];
	        this.imagePath = source["imagePath"];
	        this.rateBasis = source["rateBasis"];
	        this.rateRial = source["rateRial"];
	        this.setupCostRial = source["setupCostRial"];
	        this.notes = source["notes"];
	        this.rates = this.convertValues(source["rates"], MachineRateInput);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	
	
	export class MaterialAttributeDTO {
	    key: string;
	    valueType: string;
	    decimalValue: string;
	    integerValue: number;
	    enumCode: string;
	    textValue: string;
	    booleanValue: boolean;
	
	    static createFrom(source: any = {}) {
	        return new MaterialAttributeDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.key = source["key"];
	        this.valueType = source["valueType"];
	        this.decimalValue = source["decimalValue"];
	        this.integerValue = source["integerValue"];
	        this.enumCode = source["enumCode"];
	        this.textValue = source["textValue"];
	        this.booleanValue = source["booleanValue"];
	    }
	}
	export class MaterialAttributeEnumOptionDTO {
	    code: string;
	    label: string;
	    active: boolean;
	    position: number;
	
	    static createFrom(source: any = {}) {
	        return new MaterialAttributeEnumOptionDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.code = source["code"];
	        this.label = source["label"];
	        this.active = source["active"];
	        this.position = source["position"];
	    }
	}
	export class MaterialAttributeDefinitionDTO {
	    key: string;
	    label: string;
	    valueType: string;
	    unit: string;
	    applicableKinds: string[];
	    enumOptions: MaterialAttributeEnumOptionDTO[];
	    active: boolean;
	    position: number;
	
	    static createFrom(source: any = {}) {
	        return new MaterialAttributeDefinitionDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.key = source["key"];
	        this.label = source["label"];
	        this.valueType = source["valueType"];
	        this.unit = source["unit"];
	        this.applicableKinds = source["applicableKinds"];
	        this.enumOptions = this.convertValues(source["enumOptions"], MaterialAttributeEnumOptionDTO);
	        this.active = source["active"];
	        this.position = source["position"];
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	
	export class MaterialAttributeFilterDTO {
	    key: string;
	    value: MaterialAttributeDTO;
	
	    static createFrom(source: any = {}) {
	        return new MaterialAttributeFilterDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.key = source["key"];
	        this.value = this.convertValues(source["value"], MaterialAttributeDTO);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class MaterialAttributeInput {
	    key: string;
	    valueType: string;
	    decimalValue: string;
	    integerValue: number;
	    enumCode: string;
	    textValue: string;
	    booleanValue: boolean;
	
	    static createFrom(source: any = {}) {
	        return new MaterialAttributeInput(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.key = source["key"];
	        this.valueType = source["valueType"];
	        this.decimalValue = source["decimalValue"];
	        this.integerValue = source["integerValue"];
	        this.enumCode = source["enumCode"];
	        this.textValue = source["textValue"];
	        this.booleanValue = source["booleanValue"];
	    }
	}
	export class MaterialAttributeFilterInput {
	    key: string;
	    value: MaterialAttributeInput;
	
	    static createFrom(source: any = {}) {
	        return new MaterialAttributeFilterInput(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.key = source["key"];
	        this.value = this.convertValues(source["value"], MaterialAttributeInput);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	
	export class MaterialDTO {
	    id: string;
	    name: string;
	    sku: string;
	    category: string;
	    kind: string;
	    attributes: MaterialAttributeDTO[];
	    purchaseUnit: string;
	    consumptionUnit: string;
	    conversionFactor: string;
	    physicalStock: string;
	    reservedStock: string;
	    availableStock: string;
	    reorderLevel: string;
	    averageUnitCostRial: number;
	    highestPurchaseUnitCostRial: number;
	    inventoryValueRial: number;
	    preferredSupplier: string;
	    notes: string;
	    active: boolean;
	    lowStock: boolean;
	    createdAt: string;
	    updatedAt: string;
	
	    static createFrom(source: any = {}) {
	        return new MaterialDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	        this.sku = source["sku"];
	        this.category = source["category"];
	        this.kind = source["kind"];
	        this.attributes = this.convertValues(source["attributes"], MaterialAttributeDTO);
	        this.purchaseUnit = source["purchaseUnit"];
	        this.consumptionUnit = source["consumptionUnit"];
	        this.conversionFactor = source["conversionFactor"];
	        this.physicalStock = source["physicalStock"];
	        this.reservedStock = source["reservedStock"];
	        this.availableStock = source["availableStock"];
	        this.reorderLevel = source["reorderLevel"];
	        this.averageUnitCostRial = source["averageUnitCostRial"];
	        this.highestPurchaseUnitCostRial = source["highestPurchaseUnitCostRial"];
	        this.inventoryValueRial = source["inventoryValueRial"];
	        this.preferredSupplier = source["preferredSupplier"];
	        this.notes = source["notes"];
	        this.active = source["active"];
	        this.lowStock = source["lowStock"];
	        this.createdAt = source["createdAt"];
	        this.updatedAt = source["updatedAt"];
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class MaterialInput {
	    name: string;
	    sku: string;
	    category: string;
	    kind: string;
	    attributes: MaterialAttributeInput[];
	    purchaseUnit: string;
	    consumptionUnit: string;
	    conversionFactor: string;
	    physicalStock: string;
	    reorderLevel: string;
	    averageUnitCostRial: number;
	    preferredSupplier: string;
	    notes: string;
	
	    static createFrom(source: any = {}) {
	        return new MaterialInput(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.name = source["name"];
	        this.sku = source["sku"];
	        this.category = source["category"];
	        this.kind = source["kind"];
	        this.attributes = this.convertValues(source["attributes"], MaterialAttributeInput);
	        this.purchaseUnit = source["purchaseUnit"];
	        this.consumptionUnit = source["consumptionUnit"];
	        this.conversionFactor = source["conversionFactor"];
	        this.physicalStock = source["physicalStock"];
	        this.reorderLevel = source["reorderLevel"];
	        this.averageUnitCostRial = source["averageUnitCostRial"];
	        this.preferredSupplier = source["preferredSupplier"];
	        this.notes = source["notes"];
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class MaterialParameterSourceDTO {
	    allowedKinds: string[];
	    exposedAttributeKey: string;
	    exposedAttributeKeys: string[];
	    allowedValues: MaterialAttributeDTO[];
	    selectMaterial: boolean;
	    additionalFilters: MaterialAttributeFilterDTO[];
	
	    static createFrom(source: any = {}) {
	        return new MaterialParameterSourceDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.allowedKinds = source["allowedKinds"];
	        this.exposedAttributeKey = source["exposedAttributeKey"];
	        this.exposedAttributeKeys = source["exposedAttributeKeys"];
	        this.allowedValues = this.convertValues(source["allowedValues"], MaterialAttributeDTO);
	        this.selectMaterial = source["selectMaterial"];
	        this.additionalFilters = this.convertValues(source["additionalFilters"], MaterialAttributeFilterDTO);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class MaterialParameterSourceInput {
	    allowedKinds: string[];
	    exposedAttributeKey: string;
	    exposedAttributeKeys: string[];
	    allowedValues: MaterialAttributeInput[];
	    selectMaterial: boolean;
	    additionalFilters: MaterialAttributeFilterInput[];
	
	    static createFrom(source: any = {}) {
	        return new MaterialParameterSourceInput(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.allowedKinds = source["allowedKinds"];
	        this.exposedAttributeKey = source["exposedAttributeKey"];
	        this.exposedAttributeKeys = source["exposedAttributeKeys"];
	        this.allowedValues = this.convertValues(source["allowedValues"], MaterialAttributeInput);
	        this.selectMaterial = source["selectMaterial"];
	        this.additionalFilters = this.convertValues(source["additionalFilters"], MaterialAttributeFilterInput);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class OrderItemDTO {
	    id: string;
	    position: number;
	    serviceId: string;
	    serviceName: string;
	    serviceCode: string;
	    quantity: string;
	    quantityUnit: string;
	    resolvedParametersJson: string;
	    costBreakdownJson: string;
	    pricingSnapshotJson: string;
	    estimatedCostRial: number;
	    suggestedPriceRial: number;
	    sellingPriceRial: number;
	    notes: string;
	    outsourcedCostRial: number;
	    outsourcedShippingRial: number;
	    outsourcedSupplierId: string;
	    outsourcedNotes: string;
	
	    static createFrom(source: any = {}) {
	        return new OrderItemDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.position = source["position"];
	        this.serviceId = source["serviceId"];
	        this.serviceName = source["serviceName"];
	        this.serviceCode = source["serviceCode"];
	        this.quantity = source["quantity"];
	        this.quantityUnit = source["quantityUnit"];
	        this.resolvedParametersJson = source["resolvedParametersJson"];
	        this.costBreakdownJson = source["costBreakdownJson"];
	        this.pricingSnapshotJson = source["pricingSnapshotJson"];
	        this.estimatedCostRial = source["estimatedCostRial"];
	        this.suggestedPriceRial = source["suggestedPriceRial"];
	        this.sellingPriceRial = source["sellingPriceRial"];
	        this.notes = source["notes"];
	        this.outsourcedCostRial = source["outsourcedCostRial"];
	        this.outsourcedShippingRial = source["outsourcedShippingRial"];
	        this.outsourcedSupplierId = source["outsourcedSupplierId"];
	        this.outsourcedNotes = source["outsourcedNotes"];
	    }
	}
	export class OrderDTO {
	    projectedCostRial: number;
	    id: string;
	    orderNumber: string;
	    customerId: string;
	    customerName: string;
	    customerPhone: string;
	    notes: string;
	    createdAt: string;
	    updatedAt: string;
	    promisedAt?: string;
	    priority: string;
	    commercialStatus: string;
	    fulfillmentStatus: string;
	    paymentStatus: string;
	    archived: boolean;
	    subtotalRial: number;
	    discountRial: number;
	    totalRial: number;
	    estimatedCostRial: number;
	    actualCostRial: number;
	    marginRial: number;
	    marginPercentage: string;
	    paidRial: number;
	    remainingRial: number;
	    invoiceId: string;
	    invoiceStatus: string;
	    invoicedTotalRial: number;
	    productionJobCount: number;
	    completedProductionJobs: number;
	    inProgressProductionJobs: number;
	    items: OrderItemDTO[];
	
	    static createFrom(source: any = {}) {
	        return new OrderDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.projectedCostRial = source["projectedCostRial"];
	        this.id = source["id"];
	        this.orderNumber = source["orderNumber"];
	        this.customerId = source["customerId"];
	        this.customerName = source["customerName"];
	        this.customerPhone = source["customerPhone"];
	        this.notes = source["notes"];
	        this.createdAt = source["createdAt"];
	        this.updatedAt = source["updatedAt"];
	        this.promisedAt = source["promisedAt"];
	        this.priority = source["priority"];
	        this.commercialStatus = source["commercialStatus"];
	        this.fulfillmentStatus = source["fulfillmentStatus"];
	        this.paymentStatus = source["paymentStatus"];
	        this.archived = source["archived"];
	        this.subtotalRial = source["subtotalRial"];
	        this.discountRial = source["discountRial"];
	        this.totalRial = source["totalRial"];
	        this.estimatedCostRial = source["estimatedCostRial"];
	        this.actualCostRial = source["actualCostRial"];
	        this.marginRial = source["marginRial"];
	        this.marginPercentage = source["marginPercentage"];
	        this.paidRial = source["paidRial"];
	        this.remainingRial = source["remainingRial"];
	        this.invoiceId = source["invoiceId"];
	        this.invoiceStatus = source["invoiceStatus"];
	        this.invoicedTotalRial = source["invoicedTotalRial"];
	        this.productionJobCount = source["productionJobCount"];
	        this.completedProductionJobs = source["completedProductionJobs"];
	        this.inProgressProductionJobs = source["inProgressProductionJobs"];
	        this.items = this.convertValues(source["items"], OrderItemDTO);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class OrderItemInput {
	    serviceId: string;
	    parameters: Record<string, string>;
	    manualCosts: Record<string, number>;
	    sellingPriceOverrideRial?: number;
	    quantity: string;
	    quantityUnit: string;
	    notes: string;
	    outsourcedCostRial: number;
	    outsourcedShippingRial: number;
	    outsourcedCostOverridden: boolean;
	    outsourcedShippingOverridden: boolean;
	    outsourcedSupplierId: string;
	    outsourcedNotes: string;
	
	    static createFrom(source: any = {}) {
	        return new OrderItemInput(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.serviceId = source["serviceId"];
	        this.parameters = source["parameters"];
	        this.manualCosts = source["manualCosts"];
	        this.sellingPriceOverrideRial = source["sellingPriceOverrideRial"];
	        this.quantity = source["quantity"];
	        this.quantityUnit = source["quantityUnit"];
	        this.notes = source["notes"];
	        this.outsourcedCostRial = source["outsourcedCostRial"];
	        this.outsourcedShippingRial = source["outsourcedShippingRial"];
	        this.outsourcedCostOverridden = source["outsourcedCostOverridden"];
	        this.outsourcedShippingOverridden = source["outsourcedShippingOverridden"];
	        this.outsourcedSupplierId = source["outsourcedSupplierId"];
	        this.outsourcedNotes = source["outsourcedNotes"];
	    }
	}
	export class OrderInput {
	    customerId: string;
	    promisedAt?: string;
	    priority: string;
	    notes: string;
	    discountRial: number;
	    items?: OrderItemInput[];
	
	    static createFrom(source: any = {}) {
	        return new OrderInput(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.customerId = source["customerId"];
	        this.promisedAt = source["promisedAt"];
	        this.priority = source["priority"];
	        this.notes = source["notes"];
	        this.discountRial = source["discountRial"];
	        this.items = this.convertValues(source["items"], OrderItemInput);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	
	
	export class OutsourceInput {
	    quantity: string;
	    unitCostRial: number;
	    financialAccountId: string;
	    supplierId: string;
	    description: string;
	    sentAt: string;
	    expectedReturnAt: string;
	    receivedAt: string;
	    notes: string;
	    quotedCostRial: number;
	    actualCostRial: number;
	    paymentStatus: string;
	
	    static createFrom(source: any = {}) {
	        return new OutsourceInput(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.quantity = source["quantity"];
	        this.unitCostRial = source["unitCostRial"];
	        this.financialAccountId = source["financialAccountId"];
	        this.supplierId = source["supplierId"];
	        this.description = source["description"];
	        this.sentAt = source["sentAt"];
	        this.expectedReturnAt = source["expectedReturnAt"];
	        this.receivedAt = source["receivedAt"];
	        this.notes = source["notes"];
	        this.quotedCostRial = source["quotedCostRial"];
	        this.actualCostRial = source["actualCostRial"];
	        this.paymentStatus = source["paymentStatus"];
	    }
	}
	export class OwnerDTO {
	    id: string;
	    name: string;
	    phone: string;
	    email: string;
	    notes: string;
	    active: boolean;
	    ownershipBps: number;
	    profitSharingBps: number;
	    capitalContributedRial: number;
	    drawingsRial: number;
	    currentBalanceRial: number;
	    loanPayableRial: number;
	    loanReceivableRial: number;
	    allocatedProfitLossRial: number;
	    createdAt: string;
	    updatedAt: string;
	
	    static createFrom(source: any = {}) {
	        return new OwnerDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	        this.phone = source["phone"];
	        this.email = source["email"];
	        this.notes = source["notes"];
	        this.active = source["active"];
	        this.ownershipBps = source["ownershipBps"];
	        this.profitSharingBps = source["profitSharingBps"];
	        this.capitalContributedRial = source["capitalContributedRial"];
	        this.drawingsRial = source["drawingsRial"];
	        this.currentBalanceRial = source["currentBalanceRial"];
	        this.loanPayableRial = source["loanPayableRial"];
	        this.loanReceivableRial = source["loanReceivableRial"];
	        this.allocatedProfitLossRial = source["allocatedProfitLossRial"];
	        this.createdAt = source["createdAt"];
	        this.updatedAt = source["updatedAt"];
	    }
	}
	export class OwnerInputDTO {
	    id: string;
	    name: string;
	    phone: string;
	    email: string;
	    notes: string;
	    ownershipBps: number;
	    profitSharingBps: number;
	
	    static createFrom(source: any = {}) {
	        return new OwnerInputDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	        this.phone = source["phone"];
	        this.email = source["email"];
	        this.notes = source["notes"];
	        this.ownershipBps = source["ownershipBps"];
	        this.profitSharingBps = source["profitSharingBps"];
	    }
	}
	export class OwnerShareInputDTO {
	    ownershipBps: number;
	    profitSharingBps: number;
	    reason: string;
	
	    static createFrom(source: any = {}) {
	        return new OwnerShareInputDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.ownershipBps = source["ownershipBps"];
	        this.profitSharingBps = source["profitSharingBps"];
	        this.reason = source["reason"];
	    }
	}
	export class OwnerTransactionDTO {
	    id: string;
	    transactionNumber: string;
	    ownerId: string;
	    type: string;
	    financialAccountId: string;
	    categoryAccountId: string;
	    description: string;
	    notes: string;
	    status: string;
	    journalEntryId: string;
	    idempotencyKey: string;
	    occurredAt: string;
	    createdAt: string;
	    updatedAt: string;
	    amountRial: number;
	
	    static createFrom(source: any = {}) {
	        return new OwnerTransactionDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.transactionNumber = source["transactionNumber"];
	        this.ownerId = source["ownerId"];
	        this.type = source["type"];
	        this.financialAccountId = source["financialAccountId"];
	        this.categoryAccountId = source["categoryAccountId"];
	        this.description = source["description"];
	        this.notes = source["notes"];
	        this.status = source["status"];
	        this.journalEntryId = source["journalEntryId"];
	        this.idempotencyKey = source["idempotencyKey"];
	        this.occurredAt = source["occurredAt"];
	        this.createdAt = source["createdAt"];
	        this.updatedAt = source["updatedAt"];
	        this.amountRial = source["amountRial"];
	    }
	}
	export class OwnerTransactionInputDTO {
	    id: string;
	    ownerId: string;
	    type: string;
	    financialAccountId: string;
	    categoryAccountId: string;
	    description: string;
	    notes: string;
	    occurredAt: string;
	    idempotencyKey: string;
	    amountRial: number;
	
	    static createFrom(source: any = {}) {
	        return new OwnerTransactionInputDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.ownerId = source["ownerId"];
	        this.type = source["type"];
	        this.financialAccountId = source["financialAccountId"];
	        this.categoryAccountId = source["categoryAccountId"];
	        this.description = source["description"];
	        this.notes = source["notes"];
	        this.occurredAt = source["occurredAt"];
	        this.idempotencyKey = source["idempotencyKey"];
	        this.amountRial = source["amountRial"];
	    }
	}
	export class PaymentAllocationDTO {
	    id: string;
	    targetType: string;
	    targetId: string;
	    position: number;
	    amountRial: number;
	    reversed: boolean;
	
	    static createFrom(source: any = {}) {
	        return new PaymentAllocationDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.targetType = source["targetType"];
	        this.targetId = source["targetId"];
	        this.position = source["position"];
	        this.amountRial = source["amountRial"];
	        this.reversed = source["reversed"];
	    }
	}
	export class PaymentAllocationInput {
	    targetType: string;
	    targetId: string;
	    amountRial: number;
	
	    static createFrom(source: any = {}) {
	        return new PaymentAllocationInput(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.targetType = source["targetType"];
	        this.targetId = source["targetId"];
	        this.amountRial = source["amountRial"];
	    }
	}
	export class PaymentDTO {
	    id: string;
	    paymentNumber: string;
	    direction: string;
	    method: string;
	    financialAccountId: string;
	    customerId: string;
	    supplierId: string;
	    reference: string;
	    notes: string;
	    status: string;
	    journalEntryId: string;
	    postedAt: string;
	    createdAt: string;
	    amountRial: number;
	    allocations: PaymentAllocationDTO[];
	
	    static createFrom(source: any = {}) {
	        return new PaymentDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.paymentNumber = source["paymentNumber"];
	        this.direction = source["direction"];
	        this.method = source["method"];
	        this.financialAccountId = source["financialAccountId"];
	        this.customerId = source["customerId"];
	        this.supplierId = source["supplierId"];
	        this.reference = source["reference"];
	        this.notes = source["notes"];
	        this.status = source["status"];
	        this.journalEntryId = source["journalEntryId"];
	        this.postedAt = source["postedAt"];
	        this.createdAt = source["createdAt"];
	        this.amountRial = source["amountRial"];
	        this.allocations = this.convertValues(source["allocations"], PaymentAllocationDTO);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class PaymentInputDTO {
	    id: string;
	    direction: string;
	    method: string;
	    financialAccountId: string;
	    customerId: string;
	    supplierId: string;
	    reference: string;
	    notes: string;
	    postedAt: string;
	    idempotencyKey: string;
	    amountRial: number;
	    allocations: PaymentAllocationInput[];
	
	    static createFrom(source: any = {}) {
	        return new PaymentInputDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.direction = source["direction"];
	        this.method = source["method"];
	        this.financialAccountId = source["financialAccountId"];
	        this.customerId = source["customerId"];
	        this.supplierId = source["supplierId"];
	        this.reference = source["reference"];
	        this.notes = source["notes"];
	        this.postedAt = source["postedAt"];
	        this.idempotencyKey = source["idempotencyKey"];
	        this.amountRial = source["amountRial"];
	        this.allocations = this.convertValues(source["allocations"], PaymentAllocationInput);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class PredefinedParameterOptionDTO {
	    code: string;
	    label: string;
	    widthMM?: string;
	    heightMM?: string;
	    active: boolean;
	    position: number;
	
	    static createFrom(source: any = {}) {
	        return new PredefinedParameterOptionDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.code = source["code"];
	        this.label = source["label"];
	        this.widthMM = source["widthMM"];
	        this.heightMM = source["heightMM"];
	        this.active = source["active"];
	        this.position = source["position"];
	    }
	}
	export class PredefinedParameterDTO {
	    key: string;
	    label: string;
	    valueType: string;
	    unit: string;
	    active: boolean;
	    position: number;
	    options: PredefinedParameterOptionDTO[];
	
	    static createFrom(source: any = {}) {
	        return new PredefinedParameterDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.key = source["key"];
	        this.label = source["label"];
	        this.valueType = source["valueType"];
	        this.unit = source["unit"];
	        this.active = source["active"];
	        this.position = source["position"];
	        this.options = this.convertValues(source["options"], PredefinedParameterOptionDTO);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	
	export class PricingComponentDTO {
	    id: string;
	    name: string;
	    type: string;
	    referenceId: string;
	    materialId: string;
	    parameterKey: string;
	    enabled: boolean;
	    usageQuantity: string;
	    rateRial: number;
	    percentage: string;
	    amountRial: number;
	    explanation: string;
	
	    static createFrom(source: any = {}) {
	        return new PricingComponentDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	        this.type = source["type"];
	        this.referenceId = source["referenceId"];
	        this.materialId = source["materialId"];
	        this.parameterKey = source["parameterKey"];
	        this.enabled = source["enabled"];
	        this.usageQuantity = source["usageQuantity"];
	        this.rateRial = source["rateRial"];
	        this.percentage = source["percentage"];
	        this.amountRial = source["amountRial"];
	        this.explanation = source["explanation"];
	    }
	}
	export class ResolvedParameterDTO {
	    key: string;
	    label: string;
	    type: string;
	    value: string;
	    quantity: string;
	    materialId: string;
	    unit: string;
	
	    static createFrom(source: any = {}) {
	        return new ResolvedParameterDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.key = source["key"];
	        this.label = source["label"];
	        this.type = source["type"];
	        this.value = source["value"];
	        this.quantity = source["quantity"];
	        this.materialId = source["materialId"];
	        this.unit = source["unit"];
	    }
	}
	export class PricingDTO {
	    batchQuantity?: string;
	    layouts?: domain.PrintLayout[];
	    serviceId: string;
	    serviceName: string;
	    serviceCode: string;
	    fulfillmentMode: string;
	    defaultOutsourcedCostRial: number;
	    defaultOutsourcedShippingRial: number;
	    outsourcedCostOverridden?: boolean;
	    outsourcedShippingOverridden?: boolean;
	    sellingPriceOverridden?: boolean;
	    parameters: ResolvedParameterDTO[];
	    components: PricingComponentDTO[];
	    estimatedCostRial: number;
	    suggestedSellingPriceRial: number;
	    effectiveSellingPriceRial: number;
	    profitRial: number;
	    marginPercentage: string;
	    warnings: string[];
	    belowCost: boolean;
	    printedAreaSellingPriceRial: number;
	    wasteAreaSellingPriceRial: number;
	    roundingStepRial: number;
	    finishedWidthMM: string;
	    finishedHeightMM: string;
	
	    static createFrom(source: any = {}) {
	        return new PricingDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.batchQuantity = source["batchQuantity"];
	        this.layouts = this.convertValues(source["layouts"], domain.PrintLayout);
	        this.serviceId = source["serviceId"];
	        this.serviceName = source["serviceName"];
	        this.serviceCode = source["serviceCode"];
	        this.fulfillmentMode = source["fulfillmentMode"];
	        this.defaultOutsourcedCostRial = source["defaultOutsourcedCostRial"];
	        this.defaultOutsourcedShippingRial = source["defaultOutsourcedShippingRial"];
	        this.outsourcedCostOverridden = source["outsourcedCostOverridden"];
	        this.outsourcedShippingOverridden = source["outsourcedShippingOverridden"];
	        this.sellingPriceOverridden = source["sellingPriceOverridden"];
	        this.parameters = this.convertValues(source["parameters"], ResolvedParameterDTO);
	        this.components = this.convertValues(source["components"], PricingComponentDTO);
	        this.estimatedCostRial = source["estimatedCostRial"];
	        this.suggestedSellingPriceRial = source["suggestedSellingPriceRial"];
	        this.effectiveSellingPriceRial = source["effectiveSellingPriceRial"];
	        this.profitRial = source["profitRial"];
	        this.marginPercentage = source["marginPercentage"];
	        this.warnings = source["warnings"];
	        this.belowCost = source["belowCost"];
	        this.printedAreaSellingPriceRial = source["printedAreaSellingPriceRial"];
	        this.wasteAreaSellingPriceRial = source["wasteAreaSellingPriceRial"];
	        this.roundingStepRial = source["roundingStepRial"];
	        this.finishedWidthMM = source["finishedWidthMM"];
	        this.finishedHeightMM = source["finishedHeightMM"];
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class PricingRequest {
	    quantity: string;
	    serviceId: string;
	    parameters: Record<string, string>;
	    manualCosts: Record<string, number>;
	    sellingPriceOverrideRial?: number;
	
	    static createFrom(source: any = {}) {
	        return new PricingRequest(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.quantity = source["quantity"];
	        this.serviceId = source["serviceId"];
	        this.parameters = source["parameters"];
	        this.manualCosts = source["manualCosts"];
	        this.sellingPriceOverrideRial = source["sellingPriceOverrideRial"];
	    }
	}
	export class PricingVariationDTO {
	    id: string;
	    values: Record<string, string>;
	    priceRial: number;
	    tiers: PricingTierDTO[];
	    position: number;
	    active: boolean;
	
	    static createFrom(source: any = {}) {
	        return new PricingVariationDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.values = source["values"];
	        this.priceRial = source["priceRial"];
	        this.tiers = this.convertValues(source["tiers"], PricingTierDTO);
	        this.position = source["position"];
	        this.active = source["active"];
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class PricingTierDTO {
	    position: number;
	    minimumQuantity: string;
	    priceRial: number;
	
	    static createFrom(source: any = {}) {
	        return new PricingTierDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.position = source["position"];
	        this.minimumQuantity = source["minimumQuantity"];
	        this.priceRial = source["priceRial"];
	    }
	}
	export class PricingRuleDTO {
	    id: string;
	    type: string;
	    fixedPriceRial: number;
	    markupPercentage: string;
	    fixedMarginRial: number;
	    perUnitRateRial: number;
	    printedAreaRateRial: number;
	    wasteAreaRateRial: number;
	    parameterKey: string;
	    tiers: PricingTierDTO[];
	    variations: PricingVariationDTO[];
	
	    static createFrom(source: any = {}) {
	        return new PricingRuleDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.type = source["type"];
	        this.fixedPriceRial = source["fixedPriceRial"];
	        this.markupPercentage = source["markupPercentage"];
	        this.fixedMarginRial = source["fixedMarginRial"];
	        this.perUnitRateRial = source["perUnitRateRial"];
	        this.printedAreaRateRial = source["printedAreaRateRial"];
	        this.wasteAreaRateRial = source["wasteAreaRateRial"];
	        this.parameterKey = source["parameterKey"];
	        this.tiers = this.convertValues(source["tiers"], PricingTierDTO);
	        this.variations = this.convertValues(source["variations"], PricingVariationDTO);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class PricingVariationInput {
	    id: string;
	    values: Record<string, string>;
	    priceRial: number;
	    tiers: PricingTierInput[];
	    position: number;
	    active: boolean;
	
	    static createFrom(source: any = {}) {
	        return new PricingVariationInput(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.values = source["values"];
	        this.priceRial = source["priceRial"];
	        this.tiers = this.convertValues(source["tiers"], PricingTierInput);
	        this.position = source["position"];
	        this.active = source["active"];
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class PricingTierInput {
	    position: number;
	    minimumQuantity: string;
	    priceRial: number;
	
	    static createFrom(source: any = {}) {
	        return new PricingTierInput(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.position = source["position"];
	        this.minimumQuantity = source["minimumQuantity"];
	        this.priceRial = source["priceRial"];
	    }
	}
	export class PricingRuleInput {
	    id: string;
	    type: string;
	    fixedPriceRial: number;
	    markupPercentage: string;
	    fixedMarginRial: number;
	    perUnitRateRial: number;
	    printedAreaRateRial: number;
	    wasteAreaRateRial: number;
	    parameterKey: string;
	    tiers: PricingTierInput[];
	    variations: PricingVariationInput[];
	
	    static createFrom(source: any = {}) {
	        return new PricingRuleInput(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.type = source["type"];
	        this.fixedPriceRial = source["fixedPriceRial"];
	        this.markupPercentage = source["markupPercentage"];
	        this.fixedMarginRial = source["fixedMarginRial"];
	        this.perUnitRateRial = source["perUnitRateRial"];
	        this.printedAreaRateRial = source["printedAreaRateRial"];
	        this.wasteAreaRateRial = source["wasteAreaRateRial"];
	        this.parameterKey = source["parameterKey"];
	        this.tiers = this.convertValues(source["tiers"], PricingTierInput);
	        this.variations = this.convertValues(source["variations"], PricingVariationInput);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	
	
	
	
	export class PrintAllocationDTO {
	    reference: string;
	    targetType: string;
	    amountRial: number;
	
	    static createFrom(source: any = {}) {
	        return new PrintAllocationDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.reference = source["reference"];
	        this.targetType = source["targetType"];
	        this.amountRial = source["amountRial"];
	    }
	}
	export class StatementLineDTO {
	    date: string;
	    reference: string;
	    description: string;
	    debitRial: number;
	    creditRial: number;
	    balanceRial: number;
	
	    static createFrom(source: any = {}) {
	        return new StatementLineDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.date = source["date"];
	        this.reference = source["reference"];
	        this.description = source["description"];
	        this.debitRial = source["debitRial"];
	        this.creditRial = source["creditRial"];
	        this.balanceRial = source["balanceRial"];
	    }
	}
	export class PrintLineDTO {
	    description: string;
	    unit: string;
	    quantityUnits: number;
	    unitPriceRial: number;
	    lineTotalRial: number;
	
	    static createFrom(source: any = {}) {
	        return new PrintLineDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.description = source["description"];
	        this.unit = source["unit"];
	        this.quantityUnits = source["quantityUnits"];
	        this.unitPriceRial = source["unitPriceRial"];
	        this.lineTotalRial = source["lineTotalRial"];
	    }
	}
	export class ShopSettingsDTO {
	    shopName: string;
	    shopSubtitle: string;
	    phone: string;
	    address: string;
	    email: string;
	    website: string;
	    registrationId: string;
	    taxId: string;
	    logoPath: string;
	    documentFooter: string;
	    documentNotes: string;
	    backupDirectory: string;
	    attachmentDirectory: string;
	    monetaryRoundingStepRial: number;
	
	    static createFrom(source: any = {}) {
	        return new ShopSettingsDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.shopName = source["shopName"];
	        this.shopSubtitle = source["shopSubtitle"];
	        this.phone = source["phone"];
	        this.address = source["address"];
	        this.email = source["email"];
	        this.website = source["website"];
	        this.registrationId = source["registrationId"];
	        this.taxId = source["taxId"];
	        this.logoPath = source["logoPath"];
	        this.documentFooter = source["documentFooter"];
	        this.documentNotes = source["documentNotes"];
	        this.backupDirectory = source["backupDirectory"];
	        this.attachmentDirectory = source["attachmentDirectory"];
	        this.monetaryRoundingStepRial = source["monetaryRoundingStepRial"];
	    }
	}
	export class PrintDocumentDTO {
	    kind: string;
	    number: string;
	    date: string;
	    dueDate: string;
	    status: string;
	    customerName: string;
	    customerContact: string;
	    supplierName: string;
	    reference: string;
	    method: string;
	    accountName: string;
	    paymentStatus: string;
	    notes: string;
	    subtotalRial: number;
	    discountRial: number;
	    totalRial: number;
	    paidRial: number;
	    remainingRial: number;
	    amountRial: number;
	    shop: ShopSettingsDTO;
	    lines: PrintLineDTO[];
	    statementLines: StatementLineDTO[];
	    allocations: PrintAllocationDTO[];
	
	    static createFrom(source: any = {}) {
	        return new PrintDocumentDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.kind = source["kind"];
	        this.number = source["number"];
	        this.date = source["date"];
	        this.dueDate = source["dueDate"];
	        this.status = source["status"];
	        this.customerName = source["customerName"];
	        this.customerContact = source["customerContact"];
	        this.supplierName = source["supplierName"];
	        this.reference = source["reference"];
	        this.method = source["method"];
	        this.accountName = source["accountName"];
	        this.paymentStatus = source["paymentStatus"];
	        this.notes = source["notes"];
	        this.subtotalRial = source["subtotalRial"];
	        this.discountRial = source["discountRial"];
	        this.totalRial = source["totalRial"];
	        this.paidRial = source["paidRial"];
	        this.remainingRial = source["remainingRial"];
	        this.amountRial = source["amountRial"];
	        this.shop = this.convertValues(source["shop"], ShopSettingsDTO);
	        this.lines = this.convertValues(source["lines"], PrintLineDTO);
	        this.statementLines = this.convertValues(source["statementLines"], StatementLineDTO);
	        this.allocations = this.convertValues(source["allocations"], PrintAllocationDTO);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	
	export class ProductionConsumptionDTO {
	    reversed: boolean;
	    id: string;
	    productionJobId: string;
	    materialId: string;
	    idempotencyKey: string;
	    consumedQuantity: string;
	    wasteQuantity: string;
	    notes: string;
	    createdAt: string;
	    unitCostRial: number;
	    materialCostRial: number;
	    wasteCostRial: number;
	
	    static createFrom(source: any = {}) {
	        return new ProductionConsumptionDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.reversed = source["reversed"];
	        this.id = source["id"];
	        this.productionJobId = source["productionJobId"];
	        this.materialId = source["materialId"];
	        this.idempotencyKey = source["idempotencyKey"];
	        this.consumedQuantity = source["consumedQuantity"];
	        this.wasteQuantity = source["wasteQuantity"];
	        this.notes = source["notes"];
	        this.createdAt = source["createdAt"];
	        this.unitCostRial = source["unitCostRial"];
	        this.materialCostRial = source["materialCostRial"];
	        this.wasteCostRial = source["wasteCostRial"];
	    }
	}
	export class ProductionConsumptionInput {
	    materialId: string;
	    consumedQuantity: string;
	    wasteQuantity: string;
	    idempotencyKey: string;
	    notes: string;
	
	    static createFrom(source: any = {}) {
	        return new ProductionConsumptionInput(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.materialId = source["materialId"];
	        this.consumedQuantity = source["consumedQuantity"];
	        this.wasteQuantity = source["wasteQuantity"];
	        this.idempotencyKey = source["idempotencyKey"];
	        this.notes = source["notes"];
	    }
	}
	export class ProductionJobDTO {
	    estimatedConversionCostRial: number;
	    remainingMaterialCostRial: number;
	    projectedCostRial: number;
	    outsourceQuantity: string;
	    outsourceUnitCostRial: number;
	    outsourceFinancialAccountId: string;
	    outsourcePaymentStatus: string;
	    id: string;
	    jobNumber: string;
	    orderId: string;
	    orderItemId: string;
	    serviceName: string;
	    quantity: string;
	    quantityUnit: string;
	    assignedMachineId: string;
	    status: string;
	    priority: string;
	    notes: string;
	    plannedAt: string;
	    startedAt: string;
	    completedAt: string;
	    createdAt: string;
	    estimatedCostRial: number;
	    actualMaterialCostRial: number;
	    actualWasteCostRial: number;
	    actualOutsourcedCostRial: number;
	    actualTotalCostRial: number;
	    outsourceQuotedCostRial: number;
	    outsourceSupplierId: string;
	    outsourceDescription: string;
	    outsourceSentAt: string;
	    outsourceExpectedReturnAt: string;
	    outsourceReceivedAt: string;
	    outsourceNotes: string;
	
	    static createFrom(source: any = {}) {
	        return new ProductionJobDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.estimatedConversionCostRial = source["estimatedConversionCostRial"];
	        this.remainingMaterialCostRial = source["remainingMaterialCostRial"];
	        this.projectedCostRial = source["projectedCostRial"];
	        this.outsourceQuantity = source["outsourceQuantity"];
	        this.outsourceUnitCostRial = source["outsourceUnitCostRial"];
	        this.outsourceFinancialAccountId = source["outsourceFinancialAccountId"];
	        this.outsourcePaymentStatus = source["outsourcePaymentStatus"];
	        this.id = source["id"];
	        this.jobNumber = source["jobNumber"];
	        this.orderId = source["orderId"];
	        this.orderItemId = source["orderItemId"];
	        this.serviceName = source["serviceName"];
	        this.quantity = source["quantity"];
	        this.quantityUnit = source["quantityUnit"];
	        this.assignedMachineId = source["assignedMachineId"];
	        this.status = source["status"];
	        this.priority = source["priority"];
	        this.notes = source["notes"];
	        this.plannedAt = source["plannedAt"];
	        this.startedAt = source["startedAt"];
	        this.completedAt = source["completedAt"];
	        this.createdAt = source["createdAt"];
	        this.estimatedCostRial = source["estimatedCostRial"];
	        this.actualMaterialCostRial = source["actualMaterialCostRial"];
	        this.actualWasteCostRial = source["actualWasteCostRial"];
	        this.actualOutsourcedCostRial = source["actualOutsourcedCostRial"];
	        this.actualTotalCostRial = source["actualTotalCostRial"];
	        this.outsourceQuotedCostRial = source["outsourceQuotedCostRial"];
	        this.outsourceSupplierId = source["outsourceSupplierId"];
	        this.outsourceDescription = source["outsourceDescription"];
	        this.outsourceSentAt = source["outsourceSentAt"];
	        this.outsourceExpectedReturnAt = source["outsourceExpectedReturnAt"];
	        this.outsourceReceivedAt = source["outsourceReceivedAt"];
	        this.outsourceNotes = source["outsourceNotes"];
	    }
	}
	export class ProductionJobInput {
	    orderId: string;
	    orderItemId: string;
	    quantity: string;
	    quantityUnit: string;
	    assignedMachineId: string;
	    priority: string;
	    notes: string;
	    plannedAt?: string;
	
	    static createFrom(source: any = {}) {
	        return new ProductionJobInput(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.orderId = source["orderId"];
	        this.orderItemId = source["orderItemId"];
	        this.quantity = source["quantity"];
	        this.quantityUnit = source["quantityUnit"];
	        this.assignedMachineId = source["assignedMachineId"];
	        this.priority = source["priority"];
	        this.notes = source["notes"];
	        this.plannedAt = source["plannedAt"];
	    }
	}
	
	export class ProofDTO {
	    id: string;
	    ownerType: string;
	    ownerId: string;
	    attachmentId: string;
	    status: string;
	    versionLabel: string;
	    approverNote: string;
	    internalNote: string;
	    preparedAt?: string;
	    approvedAt?: string;
	    rejectedAt?: string;
	    createdAt?: string;
	
	    static createFrom(source: any = {}) {
	        return new ProofDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.ownerType = source["ownerType"];
	        this.ownerId = source["ownerId"];
	        this.attachmentId = source["attachmentId"];
	        this.status = source["status"];
	        this.versionLabel = source["versionLabel"];
	        this.approverNote = source["approverNote"];
	        this.internalNote = source["internalNote"];
	        this.preparedAt = source["preparedAt"];
	        this.approvedAt = source["approvedAt"];
	        this.rejectedAt = source["rejectedAt"];
	        this.createdAt = source["createdAt"];
	    }
	}
	export class PurchaseItemDTO {
	    id: string;
	    position: number;
	    materialId: string;
	    materialName: string;
	    purchaseUnit: string;
	    consumptionUnit: string;
	    purchaseQuantity: string;
	    conversionFactor: string;
	    consumptionQuantity: string;
	    unitAcquisitionCostRial: number;
	    allocatedAdditionalCostRial: number;
	    landedUnitCostRial: number;
	    lineTotalRial: number;
	    notes: string;
	
	    static createFrom(source: any = {}) {
	        return new PurchaseItemDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.position = source["position"];
	        this.materialId = source["materialId"];
	        this.materialName = source["materialName"];
	        this.purchaseUnit = source["purchaseUnit"];
	        this.consumptionUnit = source["consumptionUnit"];
	        this.purchaseQuantity = source["purchaseQuantity"];
	        this.conversionFactor = source["conversionFactor"];
	        this.consumptionQuantity = source["consumptionQuantity"];
	        this.unitAcquisitionCostRial = source["unitAcquisitionCostRial"];
	        this.allocatedAdditionalCostRial = source["allocatedAdditionalCostRial"];
	        this.landedUnitCostRial = source["landedUnitCostRial"];
	        this.lineTotalRial = source["lineTotalRial"];
	        this.notes = source["notes"];
	    }
	}
	export class PurchaseDTO {
	    id: string;
	    purchaseNumber: string;
	    supplierId: string;
	    supplierName: string;
	    supplierInvoiceNumber: string;
	    financialAccountId: string;
	    purchaseDate: string;
	    status: string;
	    notes: string;
	    subtotalRial: number;
	    discountRial: number;
	    shippingRial: number;
	    taxRial: number;
	    additionalCostsRial: number;
	    totalRial: number;
	    paidRial: number;
	    remainingRial: number;
	    createdAt: string;
	    updatedAt: string;
	    items: PurchaseItemDTO[];
	
	    static createFrom(source: any = {}) {
	        return new PurchaseDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.purchaseNumber = source["purchaseNumber"];
	        this.supplierId = source["supplierId"];
	        this.supplierName = source["supplierName"];
	        this.supplierInvoiceNumber = source["supplierInvoiceNumber"];
	        this.financialAccountId = source["financialAccountId"];
	        this.purchaseDate = source["purchaseDate"];
	        this.status = source["status"];
	        this.notes = source["notes"];
	        this.subtotalRial = source["subtotalRial"];
	        this.discountRial = source["discountRial"];
	        this.shippingRial = source["shippingRial"];
	        this.taxRial = source["taxRial"];
	        this.additionalCostsRial = source["additionalCostsRial"];
	        this.totalRial = source["totalRial"];
	        this.paidRial = source["paidRial"];
	        this.remainingRial = source["remainingRial"];
	        this.createdAt = source["createdAt"];
	        this.updatedAt = source["updatedAt"];
	        this.items = this.convertValues(source["items"], PurchaseItemDTO);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class PurchaseInput {
	    supplierId: string;
	    financialAccountId: string;
	    purchaseDate: string;
	    supplierInvoiceNumber: string;
	    notes: string;
	    discountRial: number;
	    shippingRial: number;
	    taxRial: number;
	    additionalCostsRial: number;
	
	    static createFrom(source: any = {}) {
	        return new PurchaseInput(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.supplierId = source["supplierId"];
	        this.financialAccountId = source["financialAccountId"];
	        this.purchaseDate = source["purchaseDate"];
	        this.supplierInvoiceNumber = source["supplierInvoiceNumber"];
	        this.notes = source["notes"];
	        this.discountRial = source["discountRial"];
	        this.shippingRial = source["shippingRial"];
	        this.taxRial = source["taxRial"];
	        this.additionalCostsRial = source["additionalCostsRial"];
	    }
	}
	
	export class PurchaseItemInput {
	    materialId: string;
	    purchaseQuantity: string;
	    unitAcquisitionCostRial: string;
	    notes: string;
	
	    static createFrom(source: any = {}) {
	        return new PurchaseItemInput(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.materialId = source["materialId"];
	        this.purchaseQuantity = source["purchaseQuantity"];
	        this.unitAcquisitionCostRial = source["unitAcquisitionCostRial"];
	        this.notes = source["notes"];
	    }
	}
	export class ReportRowDTO {
	    id: string;
	    referenceId: string;
	    name: string;
	    secondaryName: string;
	    category: string;
	    status: string;
	    date: string;
	    amountRial: number;
	    secondaryAmountRial: number;
	    tertiaryAmountRial: number;
	    quantityUnits: number;
	    secondaryQuantityUnits: number;
	
	    static createFrom(source: any = {}) {
	        return new ReportRowDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.referenceId = source["referenceId"];
	        this.name = source["name"];
	        this.secondaryName = source["secondaryName"];
	        this.category = source["category"];
	        this.status = source["status"];
	        this.date = source["date"];
	        this.amountRial = source["amountRial"];
	        this.secondaryAmountRial = source["secondaryAmountRial"];
	        this.tertiaryAmountRial = source["tertiaryAmountRial"];
	        this.quantityUnits = source["quantityUnits"];
	        this.secondaryQuantityUnits = source["secondaryQuantityUnits"];
	    }
	}
	export class ReportSummaryDTO {
	    key: string;
	    label: string;
	    amountRial: number;
	    secondaryAmountRial: number;
	    count: number;
	
	    static createFrom(source: any = {}) {
	        return new ReportSummaryDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.key = source["key"];
	        this.label = source["label"];
	        this.amountRial = source["amountRial"];
	        this.secondaryAmountRial = source["secondaryAmountRial"];
	        this.count = source["count"];
	    }
	}
	export class ReportDTO {
	    kind: string;
	    startDate: string;
	    endDate: string;
	    summaries: ReportSummaryDTO[];
	    rows: ReportRowDTO[];
	
	    static createFrom(source: any = {}) {
	        return new ReportDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.kind = source["kind"];
	        this.startDate = source["startDate"];
	        this.endDate = source["endDate"];
	        this.summaries = this.convertValues(source["summaries"], ReportSummaryDTO);
	        this.rows = this.convertValues(source["rows"], ReportRowDTO);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	
	
	
	export class ServiceCostComponentDTO {
	    id: string;
	    name: string;
	    type: string;
	    referenceId: string;
	    usageMode: string;
	    parameterKey: string;
	    rateId: string;
	    rateParameterKey: string;
	    usageQuantity: string;
	    multiplier: string;
	    rateRial: number;
	    percentage: string;
	    rateBasis: string;
	    enabled: boolean;
	    position: number;
	    notes: string;
	
	    static createFrom(source: any = {}) {
	        return new ServiceCostComponentDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	        this.type = source["type"];
	        this.referenceId = source["referenceId"];
	        this.usageMode = source["usageMode"];
	        this.parameterKey = source["parameterKey"];
	        this.rateId = source["rateId"];
	        this.rateParameterKey = source["rateParameterKey"];
	        this.usageQuantity = source["usageQuantity"];
	        this.multiplier = source["multiplier"];
	        this.rateRial = source["rateRial"];
	        this.percentage = source["percentage"];
	        this.rateBasis = source["rateBasis"];
	        this.enabled = source["enabled"];
	        this.position = source["position"];
	        this.notes = source["notes"];
	    }
	}
	export class ServiceCostComponentInput {
	    id: string;
	    name: string;
	    type: string;
	    referenceId: string;
	    usageMode: string;
	    parameterKey: string;
	    rateId: string;
	    rateParameterKey: string;
	    usageQuantity: string;
	    multiplier: string;
	    rateRial: number;
	    percentage: string;
	    rateBasis: string;
	    enabled: boolean;
	    notes: string;
	
	    static createFrom(source: any = {}) {
	        return new ServiceCostComponentInput(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	        this.type = source["type"];
	        this.referenceId = source["referenceId"];
	        this.usageMode = source["usageMode"];
	        this.parameterKey = source["parameterKey"];
	        this.rateId = source["rateId"];
	        this.rateParameterKey = source["rateParameterKey"];
	        this.usageQuantity = source["usageQuantity"];
	        this.multiplier = source["multiplier"];
	        this.rateRial = source["rateRial"];
	        this.percentage = source["percentage"];
	        this.rateBasis = source["rateBasis"];
	        this.enabled = source["enabled"];
	        this.notes = source["notes"];
	    }
	}
	export class ServiceMaterialVariantDTO {
	    id: string;
	    materialId: string;
	    values: Record<string, string>;
	    sellingPriceRial: number;
	    position: number;
	    active: boolean;
	
	    static createFrom(source: any = {}) {
	        return new ServiceMaterialVariantDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.materialId = source["materialId"];
	        this.values = source["values"];
	        this.sellingPriceRial = source["sellingPriceRial"];
	        this.position = source["position"];
	        this.active = source["active"];
	    }
	}
	export class ServiceParameterDTO {
	    id: string;
	    key: string;
	    label: string;
	    type: string;
	    required: boolean;
	    position: number;
	    defaultValue: string;
	    options: string[];
	    minValue?: string;
	    maxValue?: string;
	    unit: string;
	    predefinedKey: string;
	    predefinedOptions: PredefinedParameterOptionDTO[];
	    materialSource?: MaterialParameterSourceDTO;
	    active: boolean;
	
	    static createFrom(source: any = {}) {
	        return new ServiceParameterDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.key = source["key"];
	        this.label = source["label"];
	        this.type = source["type"];
	        this.required = source["required"];
	        this.position = source["position"];
	        this.defaultValue = source["defaultValue"];
	        this.options = source["options"];
	        this.minValue = source["minValue"];
	        this.maxValue = source["maxValue"];
	        this.unit = source["unit"];
	        this.predefinedKey = source["predefinedKey"];
	        this.predefinedOptions = this.convertValues(source["predefinedOptions"], PredefinedParameterOptionDTO);
	        this.materialSource = this.convertValues(source["materialSource"], MaterialParameterSourceDTO);
	        this.active = source["active"];
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class ServiceDTO {
	    id: string;
	    name: string;
	    code: string;
	    category: string;
	    description: string;
	    imagePath: string;
	    defaultUnit: string;
	    defaultPriority: string;
	    fulfillmentMode: string;
	    defaultOutsourcedCostRial: number;
	    defaultOutsourcedShippingRial: number;
	    active: boolean;
	    createdAt: string;
	    updatedAt: string;
	    parameters: ServiceParameterDTO[];
	    components: ServiceCostComponentDTO[];
	    pricingRule?: PricingRuleDTO;
	    finishedSize?: FinishedSizeDTO;
	    materialVariants: ServiceMaterialVariantDTO[];
	
	    static createFrom(source: any = {}) {
	        return new ServiceDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	        this.code = source["code"];
	        this.category = source["category"];
	        this.description = source["description"];
	        this.imagePath = source["imagePath"];
	        this.defaultUnit = source["defaultUnit"];
	        this.defaultPriority = source["defaultPriority"];
	        this.fulfillmentMode = source["fulfillmentMode"];
	        this.defaultOutsourcedCostRial = source["defaultOutsourcedCostRial"];
	        this.defaultOutsourcedShippingRial = source["defaultOutsourcedShippingRial"];
	        this.active = source["active"];
	        this.createdAt = source["createdAt"];
	        this.updatedAt = source["updatedAt"];
	        this.parameters = this.convertValues(source["parameters"], ServiceParameterDTO);
	        this.components = this.convertValues(source["components"], ServiceCostComponentDTO);
	        this.pricingRule = this.convertValues(source["pricingRule"], PricingRuleDTO);
	        this.finishedSize = this.convertValues(source["finishedSize"], FinishedSizeDTO);
	        this.materialVariants = this.convertValues(source["materialVariants"], ServiceMaterialVariantDTO);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class ServiceMaterialVariantInput {
	    id: string;
	    materialId: string;
	    values: Record<string, string>;
	    sellingPriceRial: number;
	    position: number;
	    active: boolean;
	
	    static createFrom(source: any = {}) {
	        return new ServiceMaterialVariantInput(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.materialId = source["materialId"];
	        this.values = source["values"];
	        this.sellingPriceRial = source["sellingPriceRial"];
	        this.position = source["position"];
	        this.active = source["active"];
	    }
	}
	export class ServiceParameterInput {
	    id: string;
	    key: string;
	    label: string;
	    type: string;
	    required: boolean;
	    defaultValue: string;
	    options: string[];
	    minValue?: string;
	    maxValue?: string;
	    unit: string;
	    predefinedKey: string;
	    materialSource?: MaterialParameterSourceInput;
	
	    static createFrom(source: any = {}) {
	        return new ServiceParameterInput(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.key = source["key"];
	        this.label = source["label"];
	        this.type = source["type"];
	        this.required = source["required"];
	        this.defaultValue = source["defaultValue"];
	        this.options = source["options"];
	        this.minValue = source["minValue"];
	        this.maxValue = source["maxValue"];
	        this.unit = source["unit"];
	        this.predefinedKey = source["predefinedKey"];
	        this.materialSource = this.convertValues(source["materialSource"], MaterialParameterSourceInput);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class ServiceInput {
	    name: string;
	    code: string;
	    category: string;
	    description: string;
	    imagePath: string;
	    defaultUnit: string;
	    defaultPriority: string;
	    fulfillmentMode: string;
	    defaultOutsourcedCostRial: number;
	    defaultOutsourcedShippingRial: number;
	    parameters: ServiceParameterInput[];
	    components: ServiceCostComponentInput[];
	    pricingRule?: PricingRuleInput;
	    finishedSize?: FinishedSizeInput;
	    materialVariants: ServiceMaterialVariantInput[];
	
	    static createFrom(source: any = {}) {
	        return new ServiceInput(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.name = source["name"];
	        this.code = source["code"];
	        this.category = source["category"];
	        this.description = source["description"];
	        this.imagePath = source["imagePath"];
	        this.defaultUnit = source["defaultUnit"];
	        this.defaultPriority = source["defaultPriority"];
	        this.fulfillmentMode = source["fulfillmentMode"];
	        this.defaultOutsourcedCostRial = source["defaultOutsourcedCostRial"];
	        this.defaultOutsourcedShippingRial = source["defaultOutsourcedShippingRial"];
	        this.parameters = this.convertValues(source["parameters"], ServiceParameterInput);
	        this.components = this.convertValues(source["components"], ServiceCostComponentInput);
	        this.pricingRule = this.convertValues(source["pricingRule"], PricingRuleInput);
	        this.finishedSize = this.convertValues(source["finishedSize"], FinishedSizeInput);
	        this.materialVariants = this.convertValues(source["materialVariants"], ServiceMaterialVariantInput);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class ServiceMaterialOptionDTO {
	    value: string;
	    label: string;
	    materialIds: string[];
	
	    static createFrom(source: any = {}) {
	        return new ServiceMaterialOptionDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.value = source["value"];
	        this.label = source["label"];
	        this.materialIds = source["materialIds"];
	    }
	}
	export class ServiceMaterialOptionsDTO {
	    parameterKey: string;
	    options: ServiceMaterialOptionDTO[];
	    message: string;
	
	    static createFrom(source: any = {}) {
	        return new ServiceMaterialOptionsDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.parameterKey = source["parameterKey"];
	        this.options = this.convertValues(source["options"], ServiceMaterialOptionDTO);
	        this.message = source["message"];
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	
	
	
	
	
	
	export class SupplierDTO {
	    id: string;
	    name: string;
	    code: string;
	    phone: string;
	    email: string;
	    address: string;
	    notes: string;
	    active: boolean;
	    createdAt: string;
	    updatedAt: string;
	
	    static createFrom(source: any = {}) {
	        return new SupplierDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	        this.code = source["code"];
	        this.phone = source["phone"];
	        this.email = source["email"];
	        this.address = source["address"];
	        this.notes = source["notes"];
	        this.active = source["active"];
	        this.createdAt = source["createdAt"];
	        this.updatedAt = source["updatedAt"];
	    }
	}
	export class SupplierInput {
	    name: string;
	    code: string;
	    phone: string;
	    email: string;
	    address: string;
	    notes: string;
	
	    static createFrom(source: any = {}) {
	        return new SupplierInput(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.name = source["name"];
	        this.code = source["code"];
	        this.phone = source["phone"];
	        this.email = source["email"];
	        this.address = source["address"];
	        this.notes = source["notes"];
	    }
	}
	export class TransferDTO {
	    id: string;
	    transferNumber: string;
	    sourceFinancialAccountId: string;
	    destinationFinancialAccountId: string;
	    amountRial: number;
	    transferDate: string;
	    reference: string;
	    notes: string;
	    status: string;
	    journalEntryId: string;
	    idempotencyKey: string;
	    createdAt: string;
	    updatedAt: string;
	
	    static createFrom(source: any = {}) {
	        return new TransferDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.transferNumber = source["transferNumber"];
	        this.sourceFinancialAccountId = source["sourceFinancialAccountId"];
	        this.destinationFinancialAccountId = source["destinationFinancialAccountId"];
	        this.amountRial = source["amountRial"];
	        this.transferDate = source["transferDate"];
	        this.reference = source["reference"];
	        this.notes = source["notes"];
	        this.status = source["status"];
	        this.journalEntryId = source["journalEntryId"];
	        this.idempotencyKey = source["idempotencyKey"];
	        this.createdAt = source["createdAt"];
	        this.updatedAt = source["updatedAt"];
	    }
	}
	export class TransferInputDTO {
	    id: string;
	    sourceFinancialAccountId: string;
	    destinationFinancialAccountId: string;
	    amountRial: number;
	    transferDate: string;
	    reference: string;
	    notes: string;
	    idempotencyKey: string;
	
	    static createFrom(source: any = {}) {
	        return new TransferInputDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.sourceFinancialAccountId = source["sourceFinancialAccountId"];
	        this.destinationFinancialAccountId = source["destinationFinancialAccountId"];
	        this.amountRial = source["amountRial"];
	        this.transferDate = source["transferDate"];
	        this.reference = source["reference"];
	        this.notes = source["notes"];
	        this.idempotencyKey = source["idempotencyKey"];
	    }
	}

}

export namespace sqlite {
	
	export class ProductionMaterial {
	    materialId: string;
	    name: string;
	    unit: string;
	    reservationId: string;
	    required: string;
	    planned: string;
	    reserved: string;
	    used: string;
	    available: string;
	    shortage: string;
	
	    static createFrom(source: any = {}) {
	        return new ProductionMaterial(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.materialId = source["materialId"];
	        this.name = source["name"];
	        this.unit = source["unit"];
	        this.reservationId = source["reservationId"];
	        this.required = source["required"];
	        this.planned = source["planned"];
	        this.reserved = source["reserved"];
	        this.used = source["used"];
	        this.available = source["available"];
	        this.shortage = source["shortage"];
	    }
	}

}

