import random

rows = 8
cols = 6
words = ["VAISHVI", "LEADER", "KIND", "WITTY", "DAGOAT", "STRONG", "SMART", "BOLD"]

def solve():
    board = [['' for _ in range(cols)] for _ in range(rows)]
    word_paths = {}

    def get_neighbors(r, c):
        neighbors = []
        for dr in [-1, 0, 1]:
            for dc in [-1, 0, 1]:
                if dr == 0 and dc == 0:
                    continue
                nr, nc = r + dr, c + dc
                if 0 <= nr < rows and 0 <= nc < cols:
                    neighbors.append((nr, nc))
        return neighbors

    def backtrack(word_idx, char_idx, curr_r, curr_c):
        if word_idx == len(words):
            return True
        
        word = words[word_idx]
        
        if char_idx == 0:
            # Randomize start positions to find A solution fast
            starts = [(r, c) for r in range(rows) for c in range(cols) if board[r][c] == '']
            random.shuffle(starts)
            for r, c in starts:
                board[r][c] = word[0]
                word_paths[word] = [(r, c)]
                if backtrack(word_idx, 1, r, c):
                    return True
                board[r][c] = ''
                del word_paths[word]
            return False
            
        else:
            neighbors = get_neighbors(curr_r, curr_c)
            random.shuffle(neighbors)
            for nr, nc in neighbors:
                if board[nr][nc] == '':
                    board[nr][nc] = word[char_idx]
                    word_paths[word].append((nr, nc))
                    
                    if char_idx == len(word) - 1:
                        if backtrack(word_idx + 1, 0, -1, -1):
                            return True
                    else:
                        if backtrack(word_idx, char_idx + 1, nr, nc):
                            return True
                            
                    board[nr][nc] = ''
                    word_paths[word].pop()
            return False

    if backtrack(0, 0, -1, -1):
        print("Found solution:")
        letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
        for r in range(rows):
            for c in range(cols):
                if board[r][c] == '':
                    board[r][c] = random.choice(letters)
            print(" ".join(board[r]))
        print("Paths:", word_paths)
    else:
        print("No solution found.")

solve()
