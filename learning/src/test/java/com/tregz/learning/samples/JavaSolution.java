package com.tregz.learning.samples;

public class JavaSolution {
    public String reverse(String input) {
        if (input == null) return null;
        return new StringBuilder(input).reverse().toString();
    }
}
