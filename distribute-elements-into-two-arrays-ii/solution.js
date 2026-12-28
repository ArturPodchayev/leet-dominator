var resultArray = function (nums) {
    let n = nums.length, left = new CustomAVLTree(), right = new CustomAVLTree();
    let arr1 = [nums[0]], arr2 = [nums[1]];
    left.insert(nums[0]);
    right.insert(nums[1]);
    for (let i = 2; i < n; i++) {
        let greaterLeft = left.countGreater(nums[i]);
        let greaterRight = right.countGreater(nums[i]);
        if (greaterLeft > greaterRight) {
            left.insert(nums[i]);
            arr1.push(nums[i]);
        } else if (greaterRight > greaterLeft) {
            right.insert(nums[i]);
            arr2.push(nums[i]);
        } else {
            if (left._getSize() <= right._getSize()) {
                left.insert(nums[i]);
                arr1.push(nums[i]);
            } else {
                right.insert(nums[i]);
                arr2.push(nums[i]);
            }
        }
    }
    return [...arr1, ...arr2];
};

class CustomAVLTreeNode {
    constructor(val) {
        this.val = val;
        this.left = null;
        this.right = null;
        this.height = 1;
        this.size = 1;
    }
}

class CustomAVLTree {
    constructor() {
        this.root = null;
    }
    search(val, node = this.root) {
        if (!node) return null;
        if (node.val === val) return node;
        if (val < node.val) return this.search(val, node.left);
        return this.search(val, node.right);
    }
    insert(val) {
        return this.root = this._insert(val, this.root);
    }
    _insert(val, node) {
        if (!node) return new CustomAVLTreeNode(val);
        if (val < node.val) node.left = this._insert(val, node.left);
        else node.right = this._insert(val, node.right);
        node.height = 1 + Math.max(this._getHeight(node.left), this._getHeight(node.right));
        node.size = 1 + this._getSize(node.left) + this._getSize(node.right);
        return this._rebalance(node);
    }
    remove(val, node = this.root) {
        const nodeToRemove = this.search(val, node);
        return this.root = this._remove(val, nodeToRemove, node);
    }
    _remove(val, nodeToRemove, node) {
        if (!node) return null;
        if (val < node.val) node.left = this._remove(val, nodeToRemove, node.left);
        else if (val > node.val) node.right = this._remove(val, nodeToRemove, node.right);
        else if (val === node.val && node === nodeToRemove) {
            if (!node.left && !node.right) return null;
            if (!node.right) return node.left;
            if (!node.left) return node.right;
            const leftmostNode = this._getLeftmost(node.right);
            node.val = leftmostNode.val;
            node.right = this._remove(leftmostNode.val, this.search(leftmostNode.val, node.right), node.right);
        } else return node;
        node.height = 1 + Math.max(this._getHeight(node.left), this._getHeight(node.right));
        node.size = 1 + this._getSize(node.left) + this._getSize(node.right);
        return this._rebalance(node);
    }
    getKthLargest(k) {
        let node = this.root;
        if (!node || node.size < k) return null;
        while (node) {
            let rightSize = node.right?.size ?? 0;
            if (k === rightSize + 1) return node;
            if (rightSize >= k) node = node.right;
            else {
                k -= rightSize + 1;
                node = node.left;
            }
        }
        return null;
    }
    getKthSmallest(k) {
        let node = this.root;
        if (!node || node.size < k) return null;
        while (node) {
            let leftSize = node.left?.size ?? 0;
            if (k === leftSize + 1) return node;
            if (leftSize >= k) node = node.left;
            else {
                k -= leftSize + 1;
                node = node.right;
            }
        }
        return null;
    }
    countGreater(val, node = this.root) {
        if (!node) return 0;
        return (node.val > val) ? 1 + this._getSize(node.right) + this.countGreater(val, node.left) : this.countGreater(val, node.right);
    }
    _getLeftmost(node) {
        while (node.left) node = node.left;
        return node;
    }
    _getHeight(node = this.root) {
        return node ? node.height : 0;
    }
    _getSize(node = this.root) {
        return node ? node.size : 0;
    }
    _getBalance(node = this.root) {
        return node ? this._getHeight(node.left) - this._getHeight(node.right) : 0;
    }
    _leftRotation(node) {
        let rightNode = node.right, rightNodeLeftChild = rightNode.left;
        rightNode.left = node;
        node.right = rightNodeLeftChild;
        node.height = 1 + Math.max(this._getHeight(node.left), this._getHeight(node.right));
        rightNode.height = 1 + Math.max(this._getHeight(rightNode.left), this._getHeight(rightNode.right));
        node.size = 1 + this._getSize(node.left) + this._getSize(node.right);
        rightNode.size = 1 + this._getSize(rightNode.left) + this._getSize(rightNode.right);
        return rightNode;
    }
    _rightRotation(node) {
        let leftNode = node.left, leftNodeRightChild = leftNode.right;
        leftNode.right = node;
        node.left = leftNodeRightChild;
        node.height = 1 + Math.max(this._getHeight(node.left), this._getHeight(node.right));
        leftNode.height = 1 + Math.max(this._getHeight(leftNode.left), this._getHeight(leftNode.right));
        node.size = 1 + this._getSize(node.left) + this._getSize(node.right);
        leftNode.size = 1 + this._getSize(leftNode.left) + this._getSize(leftNode.right);
        return leftNode;
    }
    _rebalance(node) {
        const balance = this._getBalance(node);
        if (balance > 1 && this._getBalance(node.left) >= 0) return this._rightRotation(node);
        else if (balance > 1 && this._getBalance(node.left) < 0) {
            node.left = this._leftRotation(node.left);
            return this._rightRotation(node);
        } else if (balance < -1 && this._getBalance(node.right) <= 0) return this._leftRotation(node);
        else if (balance < -1 && this._getBalance(node.right) > 0) {
            node.right = this._rightRotation(node.right);
            return this._leftRotation(node);
        }
        return node;
    }
}
