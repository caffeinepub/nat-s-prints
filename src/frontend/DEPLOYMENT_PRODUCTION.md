# Production Deployment Guide

## Overview
This document outlines the steps to promote the Nat's Prints storefront to production on the Internet Computer.

## Pre-Deployment Checklist

### 1. Code Review
- [ ] All features tested in draft/staging environment
- [ ] Admin authentication and authorization working correctly
- [ ] Cart functionality tested (add, remove, update quantities)
- [ ] Checkout flow tested end-to-end
- [ ] Order confirmation page displays correctly

### 2. Environment Configuration
- [ ] Verify `.env.production` exists with correct settings
- [ ] Confirm production canister IDs are configured
- [ ] Check that `DFX_NETWORK=ic` is set for mainnet deployment

### 3. Build Verification
- [ ] Run `npm run prebuild` to generate backend bindings
- [ ] Run `npm run build:skip-bindings` to create production build
- [ ] Verify `dist/` folder contains all assets
- [ ] Check that `dist/env.json` has production canister configuration

## Deployment Steps

### 1. Build Frontend Assets
