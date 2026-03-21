function Node(key, value, next = null) {
    return { key, value, next }
}

function LinkedList() {
    let head = null;

    function append(key, value) {
        const newNode = Node(key, value);
        if (!head) {
            head = newNode;
            return;
        }

        let currentNode = head;
        while (currentNode.next) currentNode = currentNode.next;
        currentNode.next = newNode;
    }

    function find(key) {
        if (!head) return;
        let currentNode = head;
        while (currentNode) {
            if (currentNode.key === key) return currentNode;
            currentNode = currentNode.next;
        }
    }

    function remove(key) {

        if (!head) return false;

        if (head.key === key) {
            head = head.next;
            return true;
        }


        let currentNode = head;
        while (currentNode.next) {
            if (currentNode.next.key === key) {
                currentNode.next = currentNode.next.next;
                return true;
            }
            currentNode = currentNode.next;
        }
        return false;
    }
    function getHead() {
        return head;
    }

    return { append, find, remove, getHead }
}

export function HashMap() {
    let capacity = 16;
    let loadFactor = 0.75;
    let occupiedBuckets = 0;
    
    let buckets = Array.from({ length: capacity }, () => LinkedList());

    function resize(option) {
        if (option === "increase") {
            capacity *= 2;
            const newBuckets = Array.from( { length: capacity }, () => LinkedList());
    
            for (let bucket of buckets) {
                let currentNode = bucket.getHead();
    
                while (currentNode) {
                    const newIndex = hash(currentNode.key);
                    newBuckets[newIndex].append(currentNode.key, currentNode.value);
                    currentNode = currentNode.next;
                }
            }
    
            buckets = newBuckets;
        } else if (option === "decrease") {
            capacity /= 2;
            if (capacity < 16) return;
            const newBuckets = Array.from( { length: capacity }, () => LinkedList());
    
            for (let bucket of buckets) {
                let currentNode = bucket.getHead();
    
                while (currentNode) {
                    const newIndex = hash(currentNode.key);
                    newBuckets[newIndex].append(currentNode.key, currentNode.value);
                    currentNode = currentNode.next;
                }
            }
            buckets = newBuckets;
        } else return;
    }

    function growthMonitor(occupiedBuckets) {
        const growthFactor = loadFactor * capacity;
        if (occupiedBuckets > growthFactor) resize("increase");
        else if (occupiedBuckets < growthFactor) resize("decrease");
    }

    function hash(key) {
        let hashCode = 0;

        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = primeNumber * hashCode + key.charCodeAt(i);
        }
        return Math.abs(hashCode % capacity);
    }

    function set(key, value) {
        const index = hash(key);
        const bucket = buckets[index];
        const existing = bucket.find(key);

        if (existing) existing.value = value;
        else {
            bucket.append(key, value);
        }     
        growthMonitor(length());   
    } 

    function get(key) {
        for (let bucket of buckets) {
            const result = bucket.find(key);
            if (result) return result.value;
        }
        return null;
    }

    function has(key) {
        for (let bucket of buckets) {
            const result = bucket.find(key);
            if (result) return true;
        }
        return false;
    }
    function remove(key) {
        for (let bucket of buckets) {
            if (bucket.remove(key)) {
                growthMonitor(length());
                return true;
            }
        }
        return false;
    }

    function length() {
        let length = 0;
        for (let bucket of buckets) {
            let currentNode = bucket.getHead();
            while (currentNode) {
                length ++;
                break;
            }
        }
        return length;
    }

    function getBuckets() {
        return buckets;
    }

    function clear() {
        occupiedBuckets = 0;
        const newBuckets = Array.from({ length: 16 }, () => LinkedList());
        buckets = newBuckets;
    }

    function keys() {
        const result = [];
        for (let bucket of buckets) {
            let currentNode = bucket.getHead();

            while (currentNode) {
                result.push(currentNode.key);
                currentNode = currentNode.next;
            }
        }
        return result;
    }

    function values() {
        const result = [];
        for (let bucket of buckets) {
            let currentNode = bucket.getHead();

            while (currentNode) {
                result.push(currentNode.value)
                currentNode = currentNode.next;
            }
        }
        return result;
    }

    function entries() {
        const result = [];
        for (let bucket of buckets) {
            let currentNode = bucket.getHead();

            while (currentNode) {
                result.push([currentNode.key, currentNode.value]);
                currentNode = currentNode.next;
            }
        }

        return result;
    }

    function printMap() {
        for (let i = 0; i < buckets.length; i++) {
            const bucket = buckets[i];
            let current = bucket.getHead();

            if (!current) {
                console.log(`Bucket ${i}: empty`);
                continue;
            }

            let output = (`Bucket ${i}: `);
            while (current) {
                output += `[${current.key}: ${current.value}] -> `;
                current = current.next;
            }

            output += "null";
            console.log(output);
        }
        console.log(`Occupied spaces: ${length()}`);
    
    }

    return { set, get, has, remove, length, clear, keys, values, entries, getBuckets, printMap }
}
